---
title: Podgląd
---

# Podgląd

**Podgląd** to obszar, w którym sprawdzasz **Połączenia** oraz korzystasz z kodu, kamery, konsoli i innych rzeczy pomocnych przy programowaniu robota.  
Podgląd składa się z kart **Połączenia · Symulacja 3D · Podgląd kodu Python · Kamera · Konsola**.  
Poniżej opisujemy funkcje dostępne na poszczególnych kartach.

## Połączenia {#robot-status}

<BlockImage module="program/Preview" id="robot-connected" /><br>

Na karcie Połączenia sprawdzisz informacje o podłączonych w tej chwili robotach.   
Po kliknięciu **Pokaż wartość czujnika w czasie rzeczywistym** możesz na bieżąco śledzić wartości czujników robota na wykresie albo w postaci liczb.  

<BlockImage module="program/Preview" id="robot-sensor" /><br>

1. Wybierasz czujnik do podglądu; każdy robot obsługuje inne rodzaje czujników.  
Wykres i sposób wyświetlania danych dopasowują się automatycznie do wartości wybranego czujnika. 

2. Wybierasz, co ile sekund wartości czujnika mają być odczytywane albo zapisywane.  
Od wybranego odstępu zależy, jak długo najdłużej można zapisywać dane i pokazywać je na wykresie. 
3. Po najechaniu myszą na wykres czujnika zobaczysz też wartość czujnika z tej chwili. 
4. Rozpocznij/zatrzymaj zapis: zapisuje dane czujnika. 
5. Eksport: zapisuje do plików zarejestrowane dane czujnika (.csv) i obraz wykresu (.png).  
Ta funkcja działa dopiero po zapisaniu danych. 
6. Zrzut: zapisuje na bieżąco obraz wykresu (.png).  
Możesz rejestrować zmiany wartości czujnika, a zapisane dane i obraz wykresu zapisać do plików.    

<br>

## Symulacja 3D {#3d-simulator}

<BlockImage module="program/Preview" id="simulator" /><br>

Na karcie Symulacja 3D możesz oglądać roboty dodane do programu w widoku 3D i uruchamiać napisany kod na wirtualnym robocie.  

Ta funkcja jest dostępna tylko wtedy, **gdy dodasz do programu robota obsługującego symulację 3D**.  

Jeśli nie dodasz obsługiwanego robota, karta pokazuje poniższy komunikat.  

<BlockImage module="program/Preview" id="simulator-empty" /><br>

Widać na nim, które roboty obsługują symulację 3D, a robota dodasz w menu [**Robot**](Menu#robot).  
Produkty obsługujące symulację 3D będą dodawane stopniowo.  

Symulacja 3D działa następująco.  

- Po kliknięciu przycisku **Uruchom** robot w widoku 3D porusza się zgodnie z twoim kodem.  
Ruchy możesz sprawdzić w widoku 3D wcześniej, nawet bez podłączonego prawdziwego robota, a gdy prawdziwy robot jest podłączony, porusza się razem z robotem w widoku 3D.
- Jeśli dodałeś kilka sztuk tego samego robota, na liście **Robot** wybierasz, który ma być widoczny na ekranie. (na przykład RaccoonBot [0], RaccoonBot [1])
- Po kliknięciu ikony **otwórz w nowym oknie** po prawej stronie listy robotów zobaczysz symulator w powiększeniu w osobnym oknie.  
Stan symulacji i kąt widzenia przenoszą się do nowego okna bez zmian, a po ponownym kliknięciu tej samej ikony lub zamknięciu okna widok wraca na kartę.  
W trakcie wykonywania kodu okna nie można przenieść.
- Gdy poszerzysz obszar podglądu, przeciągając jego lewą krawędź, widok 3D powiększa się razem z nim.

※ Symulacja 3D obsługuje tylko język koreański i angielski.  
Gdy otworzysz ją przez **otwórz w nowym oknie**, wyświetla się po **koreańsku**, jeśli [**język**](Menu#settings-language) programu to koreański, a przy wszystkich innych językach — po **angielsku**.

※ Karta Symulacja 3D jest dostępna zarówno w **edytorze blokowym**, jak i w **edytorze Pythona**.

<br>

## Podgląd kodu Python {#python-preview}

<BlockImage module="program/Preview" id="python-preview" /><br>

W podglądzie kodu Python widzisz na bieżąco, jak dodawanie i usuwanie bloków przekłada się na kod w **Pythonie**.  
Obserwując, jak bloki zamieniają się w kod, łatwiej poznasz składnię programowania. 

※ Podgląd kodu Python jest dostępny tylko w **edytorze kodu blokowego**.  
W edytorze Pythona kod pisze sam użytkownik, więc podglądu tam nie ma.

<br>

## Kamera {#camera}

<BlockImage module="program/Preview" id="camera" /><br>

Na karcie Kamera widzisz na żywo obraz z kamery podłączonej do komputera.  

Ta funkcja włącza się tylko wtedy, **gdy do programu dodasz moduł rozszerzenia korzystający z kamery**; wtedy na karcie Kamera pojawia się moduł kamery.  
W każdym module kamery dostępne są następujące funkcje.

- Możesz wybrać jedną z kamer dostępnych w komputerze i wyświetlić jej obraz.
- Przyciskiem **Wł. / Wył.** możesz włączyć albo zatrzymać obraz z kamery.
- Możesz zmienić **rozdzielczość kamery**.

<br>

## Konsola {#console}

Na karcie Konsola widzisz na bieżąco komunikaty dziennika (Log) i wykres (Scope) pojawiające się w trakcie działania programu.  
Ta karta przydaje się przy debugowaniu, śledzeniu wartości czujników i analizie na wykresie.  

### Dziennik {#console-log}
Blok **Zapisz w dzienniku** pozwala wypisać w obszarze dziennika konsoli tekst albo liczbę wraz z podanym znacznikiem.   

<BlockImage module="program/Preview" id="console-log" /><br>


### Wykres {#console-scope}

Blok **Pokaż na wykresie** pozwala pokazać wartości liczbowe jako **wykres na żywo**, osobno dla każdego znacznika.  
Ustawiając wartość minimalną, maksymalną i kolor wykresu, zobaczysz zmiany interesującej cię wartości. 

<BlockImage module="program/Preview" id="console-scope" /><br>
