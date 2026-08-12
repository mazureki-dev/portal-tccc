/*=========================================================
  PORTAL CORPORATIVO LOJA TCCC
=========================================================*/


/*=========================================
  ABRIR LINKS
=========================================*/

function abrir(link){

    window.open(link,"_blank");

}


/*=========================================
  RELÓGIO
=========================================*/

function atualizarRelogio(){

    const agora = new Date();

    document.getElementById("relogio").innerHTML =
        agora.toLocaleTimeString("pt-BR");

}

setInterval(atualizarRelogio,1000);

atualizarRelogio();


/*=========================================
  DATA
=========================================*/

function atualizarData(){

    const hoje = new Date();

    const opcoes = {

        weekday:'long',
        year:'numeric',
        month:'long',
        day:'numeric'

    };

    document.getElementById("data").innerHTML =
        hoje.toLocaleDateString("pt-BR",opcoes);

}

atualizarData();


/*=========================================
  SAUDAÇÃO
=========================================*/

function atualizarSaudacao(){

    const hora = new Date().getHours();

    let texto="";

    if(hora>=6 && hora<12){

        texto="☀️ Bom dia";

    }

    else if(hora>=12 && hora<18){

        texto="🌤 Boa tarde";

    }

    else{

        texto="🌙 Boa noite";

    }

    document.getElementById("saudacao").innerHTML=texto;

}

atualizarSaudacao();


/*=========================================
  TROCA DO FUNDO
=========================================*/

function trocarFundo(){

    const hora=new Date().getHours();

    const fundo=document.getElementById("background");

    if(hora>=18 || hora<6){

        fundo.style.backgroundImage=
        "url('img/terminal-noite.jpg')";

    }

    else{

        fundo.style.backgroundImage=
        "url('img/terminal-dia.jpg')";

    }

}

trocarFundo();


/*=========================================
  PESQUISA
=========================================*/

const pesquisa=document.getElementById("pesquisa");

pesquisa.addEventListener("keyup",function(){

    const texto=this.value.toUpperCase();

    const cards=document.querySelectorAll(".card");

    cards.forEach(function(card){

        const nome=card.dataset.nome.toUpperCase();

        if(nome.indexOf(texto)>-1){

            card.style.display="flex";

        }

        else{

            card.style.display="none";

        }

    });

});
/*=========================================
  LIMPAR PESQUISA
=========================================*/

const limpar = document.getElementById("limparPesquisa");

pesquisa.addEventListener("input", function(){

    limpar.style.display =
        this.value.length ? "block" : "none";

});

limpar.addEventListener("click", limparCampo);

document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        limparCampo();

    }

});

function limparCampo(){

    pesquisa.value="";

    limpar.style.display="none";

    pesquisa.focus();

    document.querySelectorAll(".card").forEach(function(card){

        card.style.display="flex";

    });

}
/*=========================================================
  TEMA DIA / NOITE
=========================================================*/

const botaoTema = document.getElementById("botaoTema");


/*=========================================
  APLICAR TEMA
=========================================*/

function aplicarTema(tema){

    const icone = botaoTema.querySelector("i");


    if(tema === "escuro"){

        document.body.classList.add("tema-escuro");

        icone.className = "fa-solid fa-sun";

        botaoTema.title = "Mudar para tema claro";

    }

    else{

        document.body.classList.remove("tema-escuro");

        icone.className = "fa-solid fa-moon";

        botaoTema.title = "Mudar para tema escuro";

    }

}


/*=========================================
  VERIFICAR TEMA SALVO
=========================================*/

const temaSalvo = localStorage.getItem("temaPortal");


if(temaSalvo === "escuro"){

    aplicarTema("escuro");

}

else{

    aplicarTema("claro");

}


/*=========================================
  CLIQUE NO BOTÃO
=========================================*/

botaoTema.addEventListener("click", function(){

    const temaAtual =
        document.body.classList.contains("tema-escuro")
        ? "escuro"
        : "claro";


    if(temaAtual === "claro"){

        aplicarTema("escuro");

        localStorage.setItem(
            "temaPortal",
            "escuro"
        );

    }

    else{

        aplicarTema("claro");

        localStorage.setItem(
            "temaPortal",
            "claro"
        );

    }

});