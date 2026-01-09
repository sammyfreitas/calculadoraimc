function calcularIMC(){   

	var nome = document.getElementById('input_nome').value;  	//Entrada
	var peso = document.getElementById('input_peso').value;		//Entrada
	var altura = document.getElementById('input_altura').value;	//Entrada
	var imc = peso / (altura * altura) ;				//Processamento  
	
	var resultado = document.getElementById('parag_resultado');
	resultado.innerHTML = imc.toFixed(2);
	
	// Saída


}