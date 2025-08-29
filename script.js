
document.addEventListener("DOMContentLoaded", ()=>{

    const qrText = document.getElementById("qr-text");
    const generateButton = document.getElementById('generate-button');

    const downloadButton = document.getElementById("download-button");
    const qrcodeDiv = document.getElementById('qrcode');

    let qrcode =  "";

    generateButton.addEventListener("click", ()=>{
        const text = qrText.value.trim() ;

        if(!text)
        {
            alert("Please enter some text or URL");
            return;
        }

        qrcodeDiv.innerHTML = null;

        qrcode = new QRCode( qrcodeDiv, {
            text:text,
            width: 200,
            height:200,
            colorDark: '#000000',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H, // 30% demage also accept 

        })

        downloadButton.style.display="block";
    })

    downloadButton.addEventListener("click",()=>{
        const canvas = qrcodeDiv.querySelector("canvas");
        if(!canvas)
        {
            return;
        }

         const link = document.createElement("a");
         link.download = "qrcode.png";
         link.href = canvas.toDataURL("image/png");

         document.body.appendChild(link);
         link.click();
         document.body.removeChild(link);

    } )

    qrText.addEventListener("keypress",(e)=>
    {
        if(e.key ==="Enter"){
            generateButton.click();
        }
    })

})