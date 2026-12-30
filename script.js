"use strict";
const gstRate=0.05;
let cartItems=[];
let discountApplied=false;
window.addEventListener("DOMContentLoaded",()=>{
    const foodImages=document.querySelectorAll(".food-card img");
    if(window.simpleParallax&&foodImages.length>0){
        new simpleParallax(foodImages,{scale:1.2,orientation:"up",delay:0.4,transition:"cubic-bezier(0,0,0,1)"});
    }
    if(window.gsap){
        gsap.from(".logo-wrap",{y:-20,opacity:0,duration:0.8,ease:"power2.out"});
        gsap.from(".food-card",{y:20,opacity:0,duration:0.5,stagger:0.08,ease:"power2.out"});
    }
    if(window.Splitting){
        Splitting();
    }
    if(window.simpleParallax){
        const images=document.querySelectorAll(".food-card img");
        new simpleParallax(images,{scale:1.12,orientation:"up",delay:0.4,transition:"cubic-bezier(0,0,0,1)"});
    }
    if(window.particlesJS){
        particlesJS("logoParticles",{
            particles:{
                number:{value:35,density:{enable:true,value_area:300}},
                color:{value:"#DFA22A"},
                shape:{type:"circle"},
                opacity:{value:0.7,random:true,anim:{enable:true,speed:0.5,opacity_min:0.2,sync:false}},
                size:{value:3,random:true},
                line_linked:{enable:false},
                move:{enable:true,speed:0.8,direction:"none",random:true,straight:false,out_mode:"out",bounce:false}
            },
            interactivity:{
                detect_on:"canvas",
                events:{onhover:{enable:false},onclick:{enable:false},resize:true}
            },
            retina_detect:true
        });
    }
});
function addToCart(name,price){
    if(!name||!Number.isFinite(price)||price<0)return;
    const existing=cartItems.find((item)=>item.name===name);
    if(existing){
        existing.quantity++;
    }else{
        cartItems.push({name:name,price:price,quantity:1});
    }
    displayCart();
}
function removeFromCart(name){
    cartItems=cartItems.filter((item)=>item.name!==name);
    if(cartItems.length===0)discountApplied=false;
    displayCart();
}
function calculateBill(){
    const subtotal=cartItems.reduce((sum,item)=>sum+item.price*item.quantity,0);
    const gst=subtotal*gstRate;
    const discount=discountApplied?subtotal*0.10:0;
    const finalTotal=subtotal+gst-discount;
    return{subtotal,gst,discount,finalTotal};
}
function displayCart(){
    const cart=document.getElementById("cartItems");
    const count=document.getElementById("cartCount");
    cart.replaceChildren();
    if(cartItems.length===0){
        cart.textContent="Your cart is empty.";
    }else{
        cartItems.forEach((item)=>{
            const row=document.createElement("div");
            row.className="cart-item";
            const itemText=document.createElement("span");
            itemText.textContent=`${item.name} — ₹${item.price} × ${item.quantity} = ₹${item.price*item.quantity}`;
            const btn=document.createElement("button");
            btn.textContent="Remove";
            btn.addEventListener("click",()=>removeFromCart(item.name));
            row.appendChild(itemText);
            row.appendChild(btn);
            cart.appendChild(row);
        });
    }
    count.textContent=cartItems.reduce((sum,item)=>sum+item.quantity,0);
    updateBill();
}
function updateBill(){
    const bill=calculateBill();
    document.getElementById("subtotal").textContent=bill.subtotal.toFixed(2);
    document.getElementById("gst").textContent=bill.gst.toFixed(2);
    document.getElementById("discount").textContent=bill.discount.toFixed(2);
    document.getElementById("finalTotal").textContent=bill.finalTotal.toFixed(2);
}
document.getElementById("foodMenu").addEventListener("click",(event)=>{
    const button=event.target.closest(".addBtn");
    if(!button)return;
    const name=button.dataset.name;
    const price=Number(button.dataset.price);
    addToCart(name,price);
});
document.getElementById("discountBtn").addEventListener("click",()=>{
    if(cartItems.length===0){
        if(window.Swal){
            Swal.fire("Empty Cart","Add some food first!","info");
        }else{
            alert("Add some food first!");
        }
        return;
    }
    if(discountApplied){
        if(window.Swal){
            Swal.fire("Already Applied","10% Royal Discount is active.","warning");
        }else{
            alert("Discount already applied.");
        }
        return;
    }
    discountApplied=true;
    updateBill();
    document.getElementById("orderResult").textContent="10% Royal Discount applied!";
});
document.getElementById("clearCartBtn").addEventListener("click",()=>{
    cartItems=[];
    discountApplied=false;
    displayCart();
    document.getElementById("orderResult").textContent="Cart cleared.";
});
document.getElementById("orderBtn").addEventListener("click",async()=>{
    if(cartItems.length===0){
        if(window.Swal){
            Swal.fire("Empty Cart","Please add food items first.","info");
        }else{
            alert("Please add food items first.");
        }
        return;
    }
    const{finalTotal}=calculateBill();
    let confirmed=false;
    if(window.Swal){
        const result=await Swal.fire({
            title:"Confirm Royal Feast?",
            text:`Final Bill: ₹${finalTotal.toFixed(2)}`,
            icon:"question",
            showCancelButton:true,
            confirmButtonColor:"#B93822",
            confirmButtonText:"Place Order"
        });
        confirmed=result.isConfirmed;
    }else{
        confirmed=confirm(`Final Bill: ₹${finalTotal.toFixed(2)}. Do you want to place your order?`);
    }
    if(confirmed){
        if(window.confetti){
            confetti({particleCount:90,spread:70,colors:["#DFA22A","#B93822","#FDF5E6"]});
        }
        document.getElementById("orderResult").textContent=`Order placed! Total: ₹${finalTotal.toFixed(2)} — Jai Mahishmati!`;
        cartItems=[];
        discountApplied=false;
        displayCart();
    }
});
displayCart();
