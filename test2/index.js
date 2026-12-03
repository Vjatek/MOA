if("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
            .then(registration => {
                console.log("SW registered");
            })
            .catch(error => {
                console.log("SW registration failed: ", error);
            });
    });
}




const vzdalenost = document.getElementById("vzdalenost");
const cas = document.getElementById("cas");
const rychlost = document.getElementById("rychlost");
let info = document.getElementById("info");



function spocitat() {
    if (cas.value === '' && rychlost.value === '' || cas.value === '' && vzdalenost.value === '' || vzdalenost.value === '' && rychlost.value === '') {
        info.innerText = "Nelze spočítat";
    }else if (cas.value === '0' || rychlost.value === '0') {
        info.innerText = "Nelze dělit nulou";
    }else  if (vzdalenost.value === ''){
        vzdalenost.value =  rychlost.value * cas.value;
        vzdalenost.innerText = vzdalenost.value;
        info.innerText = "";
    }else  if (cas.value === ''){
        cas.value = vzdalenost.value / rychlost.value;
        cas.innerText = cas.value;
        info.innerText = "";
    }else if (rychlost.value === ''){
        rychlost.value =  vzdalenost.value / cas.value;
        rychlost.innerText = rychlost.value;
        info.innerText = "";
    }
}