// JavaScript Document
function sombrear(){
	var str = new Array();
	//Capturar la URL
	//var url = document.URL; Funciona en Firefox pero no en IE
	var url = document.location.href;
	//Separar los parametros
	str1 = new Array();
	cad = new Array();
	str = url.substring(url.indexOf('=')+1, url.length); 
	ori = str;
	str = str.replace(/,|;|:|-|_|/gi,'');
//	str = str.replace(/^s+|s+$/g,"");
	cad = str.split("%20");
	x=0;
	for(i=0;i<cad.length;i++){
		if(cad[i] != ""){
			str1[x] = cad[i];
			x++;
		}
	}
	res="";
	for(i=0;i<texto.childNodes.length;i++){
		if(texto.childNodes[i].nodeValue != null){
			texto.childNodes[i].nodeValue = " " + texto.childNodes[i].nodeValue + " ";
			for(x=0; x<str1.length; x++)
			{
				if(ori != url){
    			texto.childNodes[i].nodeValue = texto.childNodes[i].nodeValue.replace(new RegExp("(\\W|^|\\b)("+ str1[x] +")(\\W|$|\\b)", "gi"), "$1[;:]$2[:;]$3");
    			// replace the marker text with the html text
    			// this is to avoid finding previous <span>'ed text.
    			texto.childNodes[i].nodeValue = texto.childNodes[i].nodeValue.replace(/\[;:\]/g, "<span style=\"background-color:#FFCC66\">");//;style=\"color:#FFFFFF\">");
   	 			texto.childNodes[i].nodeValue = texto.childNodes[i].nodeValue.replace(/\[:;\]/g, "</span>");
				}
			}
			res = res + texto.childNodes[i].nodeValue;
			res = res + "<br />";
		}
	}	
	
	
	if(ori != url){
		document.getElementById('texto').innerHTML=" ";
		document.write(res);
	}
}
