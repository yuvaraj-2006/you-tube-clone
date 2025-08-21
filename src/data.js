export const API_KEY='AIzaSyDm5NwUn7Z0Nr8gBRPCZ9x03S3lRgUdn0w'

export const valueConverter=(value)=>{
if(value>=1000000){
    return Math.floor(value/1000000)+"M";
}else if(value>=1000){
    return Math.floor(value/1000)+"K";
}else{
    return value;
}
}