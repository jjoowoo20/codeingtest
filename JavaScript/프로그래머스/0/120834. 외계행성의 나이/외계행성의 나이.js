function solution(age) {
    var answer = '';
    let str = age.toString();
    let alpha = "abcdefghij";

    for(let i = 0; i < str.length; i++){
        answer += alpha[str[i]];
    }

    return answer;
}