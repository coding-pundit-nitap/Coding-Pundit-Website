import type { ExecutionRequest } from '@pundit/contracts/judge';

export const STARTER_CODE: Record<ExecutionRequest['language'], string> = {
  c: `#include <stdio.h>
#include <stdlib.h>

int main(void) {

    // Write your solution here

    return 0;
}`,
  cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Write your solution here

    return 0;
}`,
  java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Write your solution here

    }
}`,
  python: `import sys

# Write your solution here
`,
};
