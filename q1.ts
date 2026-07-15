export{}
let cupsize:string = "S";
let price:number = 60;
let owncup:boolean = true
let result:number = 0
let G:number = 5
if(owncup === true){
    result = price
}else(owncup===false);
    result = price - (price * G/100)
console.log("กาแฟขนาด",cupsize ,"ราคาปกติ", price , "ถ้ามีแก้วมาเองได้รับส่วนลด", G,"%", "ราคาสุทธิ", result ,"บาท")