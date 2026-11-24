function solution(my_string) {
    var answer = '';
    for (let i = 0; i < my_string.length; i++) {
        let c = my_string[i]; 
        if (c != 'a' && c != 'e' && c != 'i' && c != 'o' && c != 'u') {
            answer += c;
        }
    }
    return answer;
}
