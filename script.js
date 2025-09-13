 let input = document.getElementById("cal-input");
 let buttons = document.querySelectorAll(".btn-all");

 let string = "";
 let arr = Array.from(buttons);

 
 arr.forEach(button => {

    
    button.addEventListener('click', (e) =>{
        if(e.target.innerHTML == "="){
            string = eval(string);
            input.value = string;
        }

        else if(e.target.innerHTML == "AC"){
            string = "";
            input.value = string;

        }

        else if(e.target.innerHTML == "Del"){
            string = string.slice(0 , -1);
            input.value = string;
        }
        else{
        string += e.target.innerHTML;
        input.value = string;
        }
    

    })
 })

 document.addEventListener('keydown', (event) =>{
    let key = event.key;
    if(!isNaN(key) || "+-/*.".includes(key)){
          string += key;
          input.value = string;
    }
        else if( key === "Enter"){
            string = eval(string);
            input.value = string;
        }
       
        else if( key === "Backspace"){
              string = string.slice(0, -1)
            input.value = string;
        }

        else if (key.toLowerCase() === "c"){
             string = "";
            input.value = string;
        }
    });
    

 