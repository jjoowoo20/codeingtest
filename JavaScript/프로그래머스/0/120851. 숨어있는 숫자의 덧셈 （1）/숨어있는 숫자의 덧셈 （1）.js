function solution(my_string) {
    var answer = 0;
    for(let i=0; i<my_string.length; i++){
        let c = my_string.charAt(i);
        
        if(c >= '0' && c <= '9') {
            answer +=parseInt(c);
        }
    }
    return answer;
}