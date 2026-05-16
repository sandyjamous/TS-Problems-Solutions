"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const floodFill = (img, sr, sc, newColor) => {
    const startRow = img[sr];
    if (!startRow)
        return img;
    const originalColor = startRow[sc];
    if (originalColor === undefined || originalColor === newColor) {
        return img;
    }
    const rows = img.length;
    const cols = startRow.length;
    const fill = (r, c) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols)
            return;
        const currentRow = img[r];
        if (currentRow && currentRow[c] === originalColor) {
            currentRow[c] = newColor;
            fill(r + 1, c);
            fill(r - 1, c);
            fill(r, c + 1);
            fill(r, c - 1);
        }
    };
    fill(sr, sc);
    return img;
};
const myImage = [
    [1, 1, 1],
    [1, 1, 0],
    [1, 0, 1],
];
// console.table(myImage);
const updatedImage = floodFill(myImage, 1, 1, 2);
// console.table(updatedImage);
const trapRainWater = (height) => {
    const n = height.length;
    if (n === 0)
        return 0;
    let totalWater = 0;
    const leftMax = new Array(n).fill(0);
    const rightMax = new Array(n).fill(0);
    leftMax[0] = height[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], height[i]);
    }
    rightMax[n - 1] = height[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], height[i]);
    }
    for (let i = 0; i < n; i++) {
        const currentHeight = height[i];
        const minWall = Math.min(leftMax[i], rightMax[i]);
        totalWater += minWall - currentHeight;
    }
    return totalWater;
};
const elevationMap = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];
const trappedWater = trapRainWater(elevationMap);
// console.log(elevationMap);
// console.log(trappedWater);
const climbStairs = (n) => {
    if (n <= 2) {
        return n;
    }
    let first = 1;
    let second = 2;
    for (let i = 3; i <= n; i++) {
        const third = first + second;
        first = second;
        second = third;
    }
    return second;
};
const numberOfSteps = 5;
const ways = climbStairs(numberOfSteps);
// console.log(`Number of stairs: ${numberOfSteps}`);
// console.log(`Number of different climbing methods: ${ways}`);
const canJump = (nums) => {
    let farthest = 0;
    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false;
        }
        const currentJump = nums[i];
        if (currentJump !== undefined) {
            farthest = Math.max(farthest, i + currentJump);
        }
        if (farthest >= nums.length - 1) {
            return true;
        }
    }
    return true;
};
const case1 = [2, 3, 1, 1, 4];
// console.log(`array is [${case1}]: You could jump`, canJump(case1));
const case2 = [3, 2, 1, 0, 4];
// console.log(`array is [${case2}]: You could jump`, canJump(case2));
const cutRod = (price, n) => {
    const dp = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) {
        let maxVal = -Infinity;
        for (let j = 0; j < i; j++) {
            const currentPiecePrice = price[j];
            const remainingRodProfit = dp[i - j - 1];
            if (currentPiecePrice !== undefined && remainingRodProfit !== undefined) {
                maxVal = Math.max(maxVal, currentPiecePrice + remainingRodProfit);
            }
        }
        dp[i] = maxVal === -Infinity ? 0 : maxVal;
    }
    return dp[n] ?? 0;
};
const prices = [1, 5, 8, 9, 10, 17, 17, 20];
const rodLength = 8;
const maxProfit = cutRod(prices, rodLength);
// console.log(`Price list per length: [${prices}]`);
// console.log(`Length of the rod to be cut: ${rodLength}`);
// console.log(`Maximum achievable profit: ${maxProfit}`);
const largestRectangleArea = (heights) => {
    const stack = [];
    let maxArea = 0;
    const h = [...heights, 0];
    for (let i = 0; i < h.length; i++) {
        while (stack.length > 0) {
            const lastIndex = stack[stack.length - 1];
            if (lastIndex !== undefined && (h[lastIndex] ?? 0) >= (h[i] ?? 0)) {
                const popIndex = stack.pop();
                if (popIndex !== undefined) {
                    const height = h[popIndex] ?? 0;
                    const peekIndex = stack[stack.length - 1];
                    const width = peekIndex === undefined ? i : i - peekIndex - 1;
                    maxArea = Math.max(maxArea, height * width);
                }
            }
            else {
                break;
            }
        }
        stack.push(i);
    }
    return maxArea;
};
const histogram = [6, 2, 5, 4, 5, 1, 6];
const result = largestRectangleArea(histogram);
// console.log("Histogram:", histogram);
// console.log("The largest possible rectangular area:", result);
const largestHistory = (matrix) => {
    if (matrix.length === 0 || !matrix[0])
        return 0;
    const rows = matrix.length;
    const cols = matrix[0].length;
    const heights = new Array(cols).fill(0);
    let maxArea = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const currentRow = matrix[r];
            if (currentRow) {
                heights[c] = currentRow[c] === 1 ? (heights[c] ?? 0) + 1 : 0;
            }
        }
        maxArea = Math.max(maxArea, largestRectangleArea(heights));
    }
    return maxArea;
};
const binaryMatrix = [
    [0, 1, 1, 0],
    [1, 1, 1, 1],
    [1, 1, 1, 1],
    [1, 1, 0, 0],
];
console.log("the result:", largestHistory(binaryMatrix));
//# sourceMappingURL=main.js.map