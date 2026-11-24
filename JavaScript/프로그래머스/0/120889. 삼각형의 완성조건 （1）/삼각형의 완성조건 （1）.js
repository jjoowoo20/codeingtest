function solution(sides) {
    var answer = 1;
    if(sides[0]+sides[1] <= sides[2] || sides[1]+sides[2] <=sides[0] || sides[0]+sides[2] <=sides[1]){
        answer=2;
    }
    return answer;
}