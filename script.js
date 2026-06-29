function getPlainText() {

    const fullname = document.getElementById("fullname").value.trim().toUpperCase();
    const year = document.getElementById("year").value.trim();
    const course = document.getElementById("course").value.trim().toUpperCase();
    const key = parseInt(document.getElementById("key").value);

    const message = document.getElementById("message");
    message.innerHTML = "";

    if(fullname==="" || year==="" || course===""){
        message.innerHTML="Please complete all fields.";
        return null;
    }

    if(isNaN(key) || key<1 || key>25){
        message.innerHTML="Key must be between 1 and 25.";
        return null;
    }

    const plaintext = `${fullname} | ${year} | ${course}`;

    document.getElementById("plaintext").value = plaintext;

    return {
        text: plaintext,
        key: key
    };

}

function caesarCipher(text,key,encrypt=true){

    let output="";

    for(let i=0;i<text.length;i++){

        let ch=text[i];

        if(ch>='A' && ch<='Z'){

            let code=ch.charCodeAt(0)-65;

            if(encrypt){
                code=(code+key)%26;
            }
            else{
                code=(code-key+26)%26;
            }

            output+=String.fromCharCode(code+65);

        }
        else{

            output+=ch;

        }

    }

    return output;

}

function encryptText(){

    const data=getPlainText();

    if(data==null) return;

    const encrypted=caesarCipher(data.text,data.key,true);

    document.getElementById("result").value=encrypted;

}

function decryptText(){

    const data=getPlainText();

    if(data==null) return;

    const encrypted=caesarCipher(data.text,data.key,true);

    const decrypted=caesarCipher(encrypted,data.key,false);

    document.getElementById("result").value=decrypted;

}