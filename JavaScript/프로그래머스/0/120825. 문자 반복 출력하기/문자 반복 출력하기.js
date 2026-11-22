function solution(my_string, n) {
    var answer = "";
    for(let i=0; i<my_string.length; i++){
        let c = my_string.charAt(i);
        for(let j=0; j<n; j++){
        answer+=c;
        }
    }
    return answer;
}