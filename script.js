const form = document.querySelector("form");
form.addEventListener("submit",function(e){
    e.preventDefault();
    const height = parseInt(document.querySelector("#height").value);
    const weight = parseInt(document.querySelector("#weight").value);
    const results = document.querySelector("#results");
    if(height===""||height<0|| isheight(NaN)){
        results.innerHTML="Please give us valid height";
    }
    else if (weight===""||weight<0|| isweight(NaN)){
        results.innerHTML="Please give us valid weight";
    }
    else { const bmi = ((weight/height*height)/10000).toFixed(2);
        results.innerHTML= `<span>${bmi}</span>}
       
    }
    
    })

    
