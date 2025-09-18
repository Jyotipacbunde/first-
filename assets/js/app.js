let cl=console.log;
const setzero=(num)=>{
	if(num<10)
	{
		return "0"+num;
	}
	else{
	return num;
	}
}

const digital=()=>{
	var digi=document.getElementById("my1");
	let current=Date.now();
	let target=new Date("march 15 2026,23:59:59").getTime();
		let diff=target-current;
		let days=Math.floor(diff/(1000*60*60*24));
		let hr=Math.floor(diff%(1000*60*60*24)/(1000*60*60));
		let min=Math.floor(diff%(1000*60*60)/(1000*60));
		let sec=Math.floor(diff%(1000*60)/(1000));
        digi.innerHTML=`${setzero(days)}  Days ${setzero(hr)} hr ${setzero(min)} min ${setzero(sec)}`;
		if(diff<0){
			clearInterval();
		digi.innerHTML="got offer latter";}
		setInterval(digital,1000);
		}
		 cl(digital());