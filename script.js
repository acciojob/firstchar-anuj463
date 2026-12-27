function firstChar(text) {
  // your code here
	let i;
	for(i=0;i<text.length;i++){
		if(text[i]>='A' && text[i]<='Z'){
			return text[i];
		}
	}
	for(i=0;i<text.length;i++){
		if(text[i]===' ' || text[i]===''){
			return text[i];
		}
	}
}

// Do not change the code below
//Uncomment the following line to show the prompt popup
//const text = prompt("Enter text:");
alert(firstChar(text));
