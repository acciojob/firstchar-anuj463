function firstChar(text) {
  // your code here
	let i,char;
	for(i=0;i<text.length;i++){
		if(text[i]>='A' && text[i]<='Z'){
			char=text[i];
			return char;
		}
		else if(text[i]>='a' && text[i]<='z'){
			char=text[i];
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
