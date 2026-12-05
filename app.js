const lyrics = `Last Christmas, I gave you my heart But the very next day you gave it away This year, to save me from tears I'll give it to someone special Last Christmas, I gave you my heart But the very next day you gave it away (you gave it away) This year, to save me from tears I'll give it to someone special (special) Once bitten and twice shy I keep my distance But you still catch my eye Tell me, baby Do you recognize me? Well, it's been a year It doesn't surprise me (Happy Christmas!) I wrapped it up and sent it With a note saying, "I love you," I meant it Now, I know what a fool I've been But if you kissed me now I know you'd fool me again Last Christmas, I gave you my heart But the very next day you gave it away (you gave it away) This year, to save me from tears I'll give it to someone special (special) Last Christmas, I gave you my heart But the very next day you gave it away This year, to save me from tears I'll give it to someone special (special) oh~ oh my baby A crowded room, friends with tired eyes I'm hiding from you, and your soul of ice My god, I thought you were someone to rely on Me? I guess I was a shoulder to cry on A face on a lover with a fire in his heart A man under cover but you tore me apart (tore me apart) Now, I've found a real love you'll never fool me again Last Christmas, I gave you my heart But the very next day you gave it away (you gave it away) This year, to save me from tears I'll give it to someone special (special) Last Christmas, I gave you my heart (gave you my heart) But the very next day you gave it away (you gave it away) This year, to save me from tears I'll give it to someone special (special) A face on a lover with a fire in his heart (gave you my heart) A man under cover but you tore him apart Maybe next year I'll give it to someone I'll give it to someone special (special) (someone) (someone)`;
let lyric = lyrics.split(" ");
let countin = 0;
const today = new Date();
const targetDate = new Date('2026-12-25');

// 밀리초 단위 차이 계산
const diffTime = targetDate - today;

// 밀리초를 일수로 변환
const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
document.addEventListener('DOMContentLoaded', function(){
    document.getElementById('lyric').innerText = lyrics;
    document.getElementById('dday').innerText = "D - " + diffDays;
})
function letitgo(){
    setTimeout(() => {
        document.getElementById('lyric').style.left = -countin + "px";
        document.getElementById('lyric').style.backgroundColor = "white";
        document.getElementById('lyric').style.borderTop = "solid";
        document.getElementById('lyric').style.borderWidth = "0.1px";
        countin++;
        letitgo();
    }, 10);
}
letitgo();