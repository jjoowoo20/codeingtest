function solution(my_string, num1, num2) {
    var answer = '';
    let s = my_string.split("");
    let temp = s[num1];
    s[num1] = s[num2];
    s[num2] = temp;
    answer = s.join("");
    return answer;
}