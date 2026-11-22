function solution(n, k) {
    var answer = 0
    var a = (n*12000) + (k*2000);
    if(n>=10){
        answer = a - Math.floor(n/10) * 2000;
    }else {
        answer = a;
    }
    return answer;
}