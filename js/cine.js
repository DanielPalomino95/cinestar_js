const getCine = async () => {
    const id = (new URLSearchParams(window.location.search)).get('id')
    const data = await fetch(`http://localhost/cinestar_sweb_php/cines/${id}`)
    if(data.status!=200)return
    const cine = (await data.json()).data
    let htmltarifas = '<div class="tabla">'
    cine.tarifas.forEach((tarifa,index) => {
        htmltarifas+=`           
                <div class="fila ${index % 2 ? 'impar':''}">
					<div class="celda-titulo">${tarifa.DiasSemana}</div>
					<div class="celda">${tarifa.Precio}</div>
				</div>
        `
    });
    htmltarifas +='</div>'
    let htmlpeliculas = '<div class="tabla">'
        htmlpeliculas += `
            <div class="fila">
				<div class="celda-cabecera">Películas</div>
				<div class="celda-cabecera">Horarios</div>
			</div>
        `
    cine.peliculas.forEach((pelicula, index) => {
        htmlpeliculas += `
            <div class="fila ${index % 2 ? 'impar' : ''}">
                <div class="celda-titulo">${pelicula.Titulo}</div>
                <div class="celda">${pelicula.Horarios}</div>
            </div>
        `
    });
    htmlpeliculas +='</div>'
    document.getElementById('contenido-interno').innerHTML=`
        <h2>${cine.RazonSocial}</h2>
				<div class="cine-info">
					<div class="cine-info datos">
						<p>${cine.Direccion}</p>
						<p>Teléfono: ${cine.Telefonos}</p>
						<br/>
                        ${htmltarifas}
                        
						<div class="aviso">
							<p>A partir del 1ro de julio de 2016, Cinestar Multicines realizará el cobro de la comisión de S/. 1.00 adicional al tarifario vigente, a los usuarios que compren sus entradas por el aplicativo de Cine Papaya para Cine Star Comas, Excelsior, Las Américas, Benavides, Breña, San Juan, UNI, Aviación, Sur, Porteño, Tumbes y Tacna.</p>
						</div>
					</div>
					<img src="img/cine/${id}.2.jpg"/>
					<br/><br/><h4>Los horarios de cada función están sujetos a cambios sin previo aviso.</h4><br/>
					<div class="cine-info peliculas">
                        ${htmlpeliculas}
					</div>
				</div>
                <br>
				<div>
					<img style="float:left;" src="img/cine/${id}.3.jpg" alt="Imagen del cine"/>
					<span class="tx_gris">Precios de los juegos: desde S/1.00 en todos los Cine Star.<br/>
						Horario de atención de juegos es de 12:00 m hasta las 10:30 pm. 
						<br/><br/>
						Visitános y diviértete con nosotros. 
						<br/><br/>
						<b>CINESTAR</b>, siempre pensando en tí. 
					</span>		
				</div>
    `
}

getCine()
