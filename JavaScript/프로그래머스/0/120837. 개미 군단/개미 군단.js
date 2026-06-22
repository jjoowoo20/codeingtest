function solution(hp) {
    var answer = 0;
   let general = Math.floor(hp / 5);

let remain = hp % 5;

let soldier = Math.floor(remain / 3);

remain = remain % 3;

let worker = remain;
    answer = general + soldier + worker;
    return answer;
}