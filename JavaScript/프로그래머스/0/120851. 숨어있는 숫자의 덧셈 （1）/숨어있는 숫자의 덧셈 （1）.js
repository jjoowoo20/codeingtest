function solution(my_string) {
    var answer = 0;
    for(let char of my_string){
         if (char >= "0" && char <= "9") {
            answer += Number(char);
        }
    }
    return answer;
}