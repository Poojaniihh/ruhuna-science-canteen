//sidebar links

let links = document.querySelectorAll('.menu a');

links.forEach(link =>{
    link.addEventListener('click',function(){
        links.forEach(l =>l.classList.remove('active'));
        link.classList.add('active');
    });
});

//Open or Closed

function canteenOpen(btn){
            if(btn.textContent.trim() ==='Canteen Open'){
                btn.textContent = 'Canteen Closed';
                btn.classList.add('closed');
            } else {
                btn.textContent = 'Canteen Open';
                btn.classList.remove('closed');
            }
        }

//accept order

let newOrders=12;
let preparing=5;

let acceptBtn=document.querySelectorAll('.accept-btn');

acceptBtn.forEach(function(btn){
    
    btn.addEventListener('click',function(){
        
        alert("Moved to Preparing!");

        newOrders=newOrders-1;
        preparing=preparing+1;

    document.getElementById('newCount').value=String(newOrders).padStart(2,'0');
    document.getElementById('preparingCount').value=String(preparing).padStart(2,'0');
    });
});

//make ready

let preparingOrder=5;
let ready=3;

let readyBtn=document.querySelectorAll('.ready-btn');

readyBtn.forEach(function(btn){
    btn.addEventListener('click',function(){

        alert("Order Ready for Pickup!");

        preparingOrder=preparingOrder-1;
        ready=ready+1;

    document.getElementById('preparingCount').value=String(preparingOrder).padStart(2,'0');
    document.getElementById('readyCount').value=String(ready).padStart(2,'0');
    });
});

