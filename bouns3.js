var majorityElement = function(nums) {
    let count = 0;
    let candidate;
    for (let i = 0; i < nums.length; i++) {
        if (count === 0) {
            candidate = nums[i];
        }
        if (nums[i] === candidate) {
            count++;
        } else {
            count--;
        }
    }
    return candidate;
};
let result = majorityElement([3,3,4,2,3,3,5]);
console.log(result);