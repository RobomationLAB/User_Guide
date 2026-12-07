---
title: Pré-visualização
---

# Pré-visualização

A **pré-visualização** é a área que serve de apoio à programação de robôs: aqui vês o **estado da ligação dos robôs** e tens também o código, a câmara, a consola e mais.  
A pré-visualização é composta pelos separadores **Ligações · Simulação 3D · Pré-visualização de Python · Câmara · Consola**.  
A seguir são descritas as funções que podes usar em cada separador.

## Estado da ligação dos robôs {#robot-status}

<BlockImage module="program/Preview" id="robot-connected" /><br>

No separador do estado da ligação dos robôs podes ver a informação dos robôs que estão ligados neste momento.   
Se clicares em **Mostrar valor do sensor em tempo real**, podes ver em tempo real os valores dos sensores do robô, como gráfico ou como número.  

<BlockImage module="program/Preview" id="robot-sensor" /><br>

1. Podes escolher o sensor que queres consultar; os tipos de sensor suportados são diferentes de robô para robô.  
Conforme o sensor escolhido, o gráfico e a forma de apresentar os dados mudam automaticamente para se adaptarem aos valores desse sensor. 

2. Podes escolher com que intervalo, em segundos, os valores do sensor são consultados ou registados.  
Conforme o intervalo escolhido, muda o tempo máximo durante o qual os dados podem ser registados e apresentados no gráfico. 
3. Se passares o rato por cima do gráfico do sensor, podes ver ao mesmo tempo, em tempo real, o valor do sensor nesse momento. 
4. Iniciar/parar o registo: regista os dados do sensor. 
5. Exportar: guarda em ficheiros os dados de sensor registados (.csv) e o ecrã do gráfico (.png).  
Esta função só pode ser usada depois de teres registado dados. 
6. Capturar: guarda em tempo real o ecrã do gráfico atual (.png).  
Podes registar a variação dos valores do sensor e guardar em ficheiros os dados registados e o ecrã do gráfico.    

<br>

## Simulação 3D {#3d-simulator}

<BlockImage module="program/Preview" id="simulator" /><br>

No separador Simulação 3D podes ver numa vista 3D os robôs que adicionaste ao programa e executar o código que escreveste num robô virtual.  

Esta funcionalidade só está disponível **se tiveres adicionado ao programa um robô que suporte a simulação 3D**.  

Se não tiveres adicionado um robô suportado, o separador mostra o aviso abaixo.  

<BlockImage module="program/Preview" id="simulator-empty" /><br>

Aí podes ver que robôs suportam a simulação 3D e adicionar um a partir do menu [**Robô**](Menu#robot).  
Os produtos que suportam a simulação 3D vão sendo acrescentados aos poucos.  

A simulação 3D funciona assim.  

- Ao clicares no botão **Executar**, o robô da vista 3D move-se de acordo com o teu código.  
Podes verificar antecipadamente os movimentos na vista 3D mesmo sem um robô real ligado, e se um robô real estiver ligado, o robô real e o da vista 3D movem-se em conjunto.
- Se tiveres adicionado várias unidades do mesmo robô, podes escolher na lista **Robô** qual é apresentado no ecrã. (por exemplo RaccoonBot [0], RaccoonBot [1])
- Se clicares no ícone **abrir numa janela nova** à direita da lista de robôs, podes ver o simulador em grande numa janela separada.  
O estado da simulação e o ângulo de visão mantêm-se ao passar para a janela nova, e se clicares outra vez no mesmo ícone ou fechares a janela, a vista regressa ao separador.  
Não podes mover a janela enquanto o código está a ser executado.
- Se arrastares o limite esquerdo da área de pré-visualização para a alargar, a vista 3D cresce com ela.

※ A simulação 3D só suporta coreano e inglês.  
Se a abrires com **abrir numa janela nova**, é apresentada em **coreano** quando o [**idioma**](Menu#settings-language) do programa é o coreano, e em **inglês** em todos os outros idiomas.

※ O separador Simulação 3D está disponível tanto no **editor de blocos** como no **editor de Python**.

<br>

## Pré-visualização de Python {#python-preview}

<BlockImage module="program/Preview" id="python-preview" /><br>

Na pré-visualização de Python podes ver em tempo real como os blocos são convertidos em código **Python** quando os acrescentas ou os retiras.  
Vendo ao mesmo tempo como os blocos são convertidos em código, aprendes a sintaxe da programação com mais facilidade. 

※ A pré-visualização de Python só existe no **editor de programação com blocos**.  
No editor de Python é o próprio utilizador que escreve o código, por isso não há pré-visualização.

<br>

## Câmara {#camera}

<BlockImage module="program/Preview" id="camera" /><br>

No separador da câmara podes ver em tempo real a imagem de uma câmara ligada ao PC.  

Esta função só fica ativa **se tiveres acrescentado ao programa um módulo de extensão que usa a câmara**; nesse caso é criado um módulo de câmara no separador da câmara.  
Em cada módulo de câmara podes usar as funções seguintes.

- Podes escolher uma das câmaras disponíveis no PC e apresentar a sua imagem.
- Com o botão **Ligada / Desligada** podes apresentar ou parar a imagem da câmara.
- Podes alterar a **resolução da câmara**.

<br>

## Consola {#console}

No separador da consola podes ver em tempo real as mensagens de registo (Log) que saem durante a execução do programa e os gráficos do osciloscópio (Scope).  
Este separador serve para depurar, monitorizar valores de sensores, fazer análises com base em gráficos e mais.  

### Registo {#console-log}
Com o bloco **Registar** podes apresentar na área de registo da consola um texto ou um valor numérico, juntamente com a etiqueta que indicares.   

<BlockImage module="program/Preview" id="console-log" /><br>


### Osciloscópio {#console-scope}

Com o bloco **Apresentar gráfico** podes representar valores numéricos, por etiqueta, num **gráfico em tempo real**.  
Definindo o valor mínimo, o valor máximo e a cor do gráfico, vês visualmente a variação do valor que te interessa. 

<BlockImage module="program/Preview" id="console-scope" /><br>
