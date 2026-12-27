function firstChar(text) {
  // your code here
	let i,char;
	for(i=0;i<text.length;i++){
		if(text[i+1]>='A' && text[i+1]<='Z'){
			char=text[i+1];
			return char;
		}
		else if(text[i+1]>='a' && text[i+1]<='z'){
			char=text[i+1];
			return char;
		}
	}
	for(i=0;i<text.length;i++){
		if(text[i]===' ' || text[i]==='' || text[i]){
			char=text[i];
			return char;
		}
	}
}

// Do not change the code below
//Uncomment the following line to show the prompt popup
//const text = prompt("Enter text:");
alert(firstChar(text));
