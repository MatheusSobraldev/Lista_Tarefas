$(document).ready(function(){
    $('header button').click(function() {
        $('form').slideDown();

    })

    $('#botao-cancelar').click(function(){
        $('form').slideUp();
    })

    $('form').on('submit', function(e) {
    e.preventDefault();
    
    const novaTarefa = $('#tarefa-nova').val();
    const novoDia = $('#dia').val();
    const novoHorario = $('#horario').val();
    const novoItem = $('<li class="tarefa"></li>');

    $(`<span class="nome">${novaTarefa}</span>`).appendTo(novoItem);
    $(`<div class="detalhes">
      <span class="dia">${novoDia}</span>
      <span class="hora">${novoHorario}</span>
      <button class="excluir">Excluir tarefa</button>
    </div>`).appendTo(novoItem);

    $(novoItem).appendTo('#Lista-Tarefas');
    $('#tarefa-nova').val('');
    $('#dia').val('');
    $('#horario').val('');
    $('form').slideUp();   
    });

        $(document).on('click', '.tarefa .nome', function () {
        $(this).toggleClass('concluida');
    });
    
    $(document).on('click', '.excluir', function () {
        $(this).closest('li').fadeOut(300, function () {
            $(this).remove();
        });
    });
});