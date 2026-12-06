let links = document.querySelectorAll('.menu-link2');

links.forEach(link =>{
    link.addEventListener('click',function(){
        links.forEach(l =>l.classlist.remove('active'));
        this.classlist.add('active');
    });
});

function confirmPayment(cnfirm){
            const column2 = cnfirm.closest('.column2');
            const strip = column2.querySelector('.black3');

            strip.classList.add('show');

            confirm.disabled = true;

            setTimeout(function(){
                strip.classList.remove('show');
            },3000);
        }

function lookupToken(cnfirm){
            const column1 = cnfirm.closest('.column1');
            const strip = column1.querySelector('.black4');

            strip.classList.add('show');

            confirm.disabled = true;

            setTimeout(function(){
                strip.classList.remove('show');
            },3000);
        }
