import java.util.Arrays;
class Solution {
    public String solution(String my_string) {
        String s = my_string.toLowerCase();
        char [] c = s.toCharArray();
        Arrays.sort(c);
        String answer = new String(c);
        return answer;
    }
}