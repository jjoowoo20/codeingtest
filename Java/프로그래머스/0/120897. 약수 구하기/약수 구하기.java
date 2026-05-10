class Solution {
    public int[] solution(int n) {
        
        // 약수 개수 세기
        int count = 0;
        
        for(int i = 1; i <= n; i++){
            if(n % i == 0){
                count++;
            }
        }
        
        // 배열 생성
        int[] answer = new int[count];
        
        int index = 0;
        
        // 약수 넣기
        for(int i = 1; i <= n; i++){
            if(n % i == 0){
                answer[index] = i;
                index++;
            }
        }
        
        return answer;
    }
}