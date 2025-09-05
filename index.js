document.addEventListener('DOMContentLoaded', function() {
    const btn1=document.getElementById('btn-1');
    const box1=document.getElementById("displaybox-1");
    const body=document.body;
    const container=document.getElementById("container");


    function hideAllboxes(){
        const boxes=document.querySelectorAll('[id^="displaybox-"]');
        boxes.forEach(box =>{
            box.style.display="none";
        })
    }


    btn1.addEventListener("click",function() {
        localStorage.setItem('lastmood','happy');
        hideAllboxes();
        box1.style.display='block';
        box1.innerHTML="Happiness is not by chance, but by choice." 
        container.style.backgroundColor="#FFC900";
        box1.style.backgroundColor="#66ef66ff";
        box1.style.color="#FFFFFF"
        body.style.backgroundImage="url('emojis/happy.gif')";
    })

    const btn2=document.getElementById('btn-2');
    const box2=document.getElementById("displaybox-2");
    btn2.addEventListener("click",function() {
        localStorage.setItem('lastmood','sad');
        hideAllboxes();
        box2.innerHTML="Tough times never last, but tough people do."
        box2.style.display='block';
        box2.style.backgroundColor="#F9F3A3";
        container.style.backgroundColor="darkblue";
        box2.style.color="#000000"
        body.style.backgroundImage="url('emojis/sad.gif')";
    })

    const btn3=document.getElementById('btn-3');
    const box3=document.getElementById("displaybox-3");
    btn3.addEventListener("click",function() {
        localStorage.setItem('lastmood','fear');
        hideAllboxes();
        box3.innerHTML="Everything you’ve ever wanted is on the other side of fear."
        box3.style.display='block';
        box3.style.backgroundColor="#008080";
        container.style.backgroundColor="gray";
        box3.style.color="#FFFFFF"
        body.style.backgroundImage="url('emojis/fear.gif')";
    })

    const btn4=document.getElementById('btn-4');
    const box4=document.getElementById("displaybox-4");
    btn4.addEventListener("click",function() {
        localStorage.setItem('lastmood','angry');
        hideAllboxes();
        box4.innerHTML="The best revenge is not screaming. It’s winning. It’s proving they lost someone powerful."
        box4.style.display='block';
        box4.style.backgroundColor="#FFF8E8";
        container.style.backgroundColor="#DC2525";
        box4.style.color="#CC0000";
        body.style.backgroundImage="url('emojis/angry.gif')";
    })

    const btn5=document.getElementById('btn-5');
    const box5=document.getElementById("displaybox-5");
    btn5.addEventListener("click",function() {
        localStorage.setItem('lastmood','tired');
        hideAllboxes();
        box5.innerHTML="You don’t stop when you’re tired. You stop when you’re done."
        box5.style.display='block';
        box5.style.backgroundColor="skyblue";
        container.style.backgroundColor="black";
        box5.style.color="#000000"
        body.style.backgroundImage="url('emojis/tired.gif')";
    })
    const lastMood = localStorage.getItem('lastmood');
    if (lastMood) {
        switch(lastMood) {
            case 'happy': btn1.click(); break;
            case 'sad': btn2.click(); break;
            case 'fear': btn3.click(); break;
            case 'angry': btn4.click(); break;
            case 'tired': btn5.click(); break;
        }
    }
})