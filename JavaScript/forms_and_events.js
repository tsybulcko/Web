// JavaScript source code
function Factorial()
{
    let numberElement = document.getElementById("number");
    let number = numberElement.value;
    let resultElement = document.getElementById("factorial-result");
    let f = BigInt(1);
    for (let i = 1n; i <= number; i++)
    {
        f *= i;
    }
    //resultElement.value = `${number}! = ${f}`;
    resultElement.innerHTML = `${number}! = ${f}`;
}

function setImage()
{
    let filename = document.getElementById("image-file");
    let reader = new FileReader();
    reader.onload = function (event)
    {
        document.getElementById("image").src = event.target.result;
    }
    reader.readAsDataURL(filename.files[0]);
}
function setBackgroundColor(event)
{
    document.body.style.backgroundColor = event.target.value;
    console.log(event.target.id);
   // document.body.style.backgroundColor = document.getElementById("background-color").value;
}
function setForegroundColor()
{
    document.body.style.color = document.getElementById("foreground-color").value;
}
let color = document.getElementById("foreground-color");
color.addEventListener("input", setColor);
function setColor(event)
{
    /*------------------------------------------------------------------------------
    == - сравнивает два значени€;
    === - сравнивает два значени€ и типы этих значений;
    === - возвращает 'true' толбко в том лучае, если совпадают как значени€, так и типы данных.
    --------------------------------------------------------------------------------
    */
    document.body.style[(event.target.id === 'background-color' ? 'backgroundColor' : 'color')] = event.target.value;
    /*(event.target.id === "background-color" ?
        document.body.style.backgroundColor :
        document.body.style.color) = event.target.value;
    */
   /*if (event.target.id === "background-color")
        document.body.backgroundColor = event.target.value;
    else
        document.body.color = event.target.color;
        */
    console.log(event.target.id);
    
}
document.addEventListener("mousemove", traceMouse);
function traceMouse(event)
{
    document.getElementById("mouse").innerHTML =
        `X = ${event.clientX}, Y = ${event.clientY}`;
}

document.getElementById("switch-background").addEventListener("click", switchBackground);
function switchBackground(event)
{
    document.body.style.backgroundColor = '';
    document.body.style.color = '';
    document.body.className = document.body.className === "dark" ? "light" : "dark";
    /*let skin = document.body.className;
    let switchButton = document.getElementById("switch-background");
    switchButton.src = skin === "dark" ? "moon.jpg" : "sun.png";
    document.body.className = skin === "dark" ? "light" : "dark";
    //document.getElementById("debug-background").innerHTML = switchButton.src;
    document.getElementById("debug-background").innerHTML = document.body.className;
    */
}
document.getElementById("switch-background-delay").addEventListener("change", setDelay);
function setDelay(e)
{
    let delay = e.target.value;
    document.getElementById('switch-background').style.transition =
        document.body.style.transition = 
        `color ${delay}s, background-color ${delay}s, background-image ${delay}s`;
    console.log(document.body.style);
    console.log(document.getElementById('#switch-background').style);
}

/*/////////////////////////////////////////////////////////////////////////////////////////////////*/

function addLeadingZero(number)
{
    return number < 10 ? "0" + `${number}` : `${number}`;
}
function tickTimer()
{
    let date = new Date();
    document.getElementById("raw-date").innerHTML = date.toString();

    document.getElementById("hours").innerHTML =   addLeadingZero(date.getHours());
    document.getElementById("minutes").innerHTML = addLeadingZero(date.getMinutes());
    document.getElementById("seconds").innerHTML = addLeadingZero(date.getSeconds());

    document.getElementById("years").innerHTML =   addLeadingZero(date.getFullYear());
    document.getElementById("months").innerHTML = addLeadingZero(date.getMonth()+1);
    document.getElementById("days").innerHTML = addLeadingZero(date.getDate());

    document.getElementById("day-of-week").innerHTML = date.toLocaleDateString("en", { weekday: 'long' });

    document.getElementById("current-date").style.visibility = document.getElementById("show-date").checked ? 'visible' : 'hidden';
    document.getElementById("day-of-week").style.visibility = document.getElementById("show-weekday").checked ? 'visible' : 'hidden';

    setTimeout(tickTimer, 100);
}
tickTimer();
/*/////////////////////////////////////////////////////////////////////////////////////////////////*/
document.getElementById('btn-start').addEventListener("click", startCountdownTimer);
function startCountdownTimer()
{
    let targetDate = document.getElementById("target-date");
    let targetTime = document.getElementById("target-time");
    let btnStart = document.getElementById("btn-start"); //получаем кнопку
    if (btnStart.value === "Start")
    {
        btnStart.value = "Stop";
        targetDate.disabled = targetTime.disabled = true;
        tickCountdown();
    }
    else
    {
        btnStart.value = "Stsrt";
        targetDate.disabled = targetTime.disabled = false;
    }
}
function tickCountdown()
{
    let now = new Date();

    let targetDateControl = document.getElementById("target-date");
    let targetTimeControl = document.getElementById("target-time"); //получили элементы управлени€

    let targetDateValue = targetDateControl.valueAsDate;
    let targetTimeValue = targetTimeControl.valueAsDate;

    document.getElementById("timezone").innerHTML = now.getTimezoneOffset() / 60;
    //¬ыравниваем часовой по€с:
    targetDateValue.setHours(targetDateValue.getHours() + targetDateValue.getTimezoneOffset() / 60);
    targetTimeValue.setHours(targetTimeValue.getHours() + targetDateValue.getTimezoneOffset() / 60);

    targetTimeValue.setFullYear(targetDateValue.getFullYear());
    targetTimeValue.setMonth(targetDateValue.getMonth());
    targetTimeValue.setDate(targetDateValue.getDate());  //¬ыравниваем дату и врем€

    let timestamp = targetTimeValue - now;
    let duration = Math.trunc(timestamp / 1000);

    document.getElementById("timestamp").innerHTML = timestamp;
    document.getElementById("duration").innerHTML = duration;
    document.getElementById("target-date-value").innerHTML = targetDateValue;
    document.getElementById("target-time-value").innerHTML = targetTimeValue;

    const SECONDS_PER_MINUTE = 60;
    const SECONDS_PER_HOUR = 3600;
    const SECONDS_PER_DAY = 86400;

    let time_of_day = duration % SECONDS_PER_DAY;
    let hours = Math.trunc(time_of_day / SECONDS_PER_HOUR);
    time_of_day = time_of_day % SECONDS_PER_HOUR;
    let minutes = Math.trunc(time_of_day / SECONDS_PER_MINUTE);
    time_of_day = time_of_day % SECONDS_PER_MINUTE;

    document.getElementById('hours-unit').innerHTML = addLeadingZero(hours);
    document.getElementById('minutes-unit').innerHTML = addLeadingZero(minutes);
    document.getElementById('seconds-unit').innerHTML = addLeadingZero(time_of_day);

    setTimeout(tickCountdown, 100);
}