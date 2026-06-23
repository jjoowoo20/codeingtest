function solution(num, k) {
    var answer = 0;
    let str = num.toString();
    let idx = str.indexOf(k.toString());
    if(idx === -1){
        answer = -1;
    }else answer = idx+1;
    return answer;
}