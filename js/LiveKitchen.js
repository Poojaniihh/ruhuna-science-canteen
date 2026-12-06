let links = document.querySelectorAll('.menu-link1');

links.forEach(link =>{
    link.addEventListener('click',function(){
        links.forEach(l =>l.classlist.remove('active'));
        this.classlist.add('active');
    });
});

 function acceptOrder(btn){
            const column = btn.closest('.column');
            const strip = column.querySelector('.black1');

            strip.classList.add('show');

            btn.disabled = true;

            setTimeout(function(){
                strip.classList.remove('show');
            },3000);
        }

function readyOrder(btn){
            const column = btn.closest('.column');
            const strip = column.querySelector('.black2');

            strip.classList.add('show');
            
            btn.disabled = true;

            setTimeout(function(){
                strip.classList.remove('show');
            },3000);
        }

function canteenOpen(btn){
            if(btn.textContent.trim() ==='Canteen Open'){
                btn.textContent = 'Canteen Closed';
                btn.classList.add('closed');
            } else {
                btn.textContent = 'Canteen Open';
                btn.classList.remove('closed');
            }
        }
