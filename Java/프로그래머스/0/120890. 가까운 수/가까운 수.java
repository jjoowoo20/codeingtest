class Solution {
    public int solution(int[] array, int n) {
        int answer = array[0];
        
        for (int num : array) {
            int diff1 = Math.abs(num - n);
            int diff2 = Math.abs(answer - n);
            
            if (diff1 < diff2) {
                answer = num;
            } else if (diff1 == diff2 && num < answer) {
                answer = num;
            }
        }
        
        return answer;
    }
}