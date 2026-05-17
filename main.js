// DOM Elements
const arrInput = document.getElementById("arrInput");
const btnSubmit = document.getElementById("btnSubmit");
const displayArr = document.getElementById("displayArr");
const outputConsole = document.getElementById("outputConsole");

const positionA = document.getElementById("positionA");
const positionB = document.getElementById("positionB");
const btnSwap = document.getElementById("btnSwap");
const btnAsc = document.getElementById("btnAsc");
const btnPrime = document.getElementById("btnPrime");
const btnInteger = document.getElementById("btnInteger");
const btnCompare = document.getElementById("btnCompare");
const btnTotalPositive = document.getElementById("btnTotalPositive");
const btnCountPositive = document.getElementById("btnCountPositive");
const btnMinNumber = document.getElementById("btnMinNumber");
const btnMinPositiveNumber = document.getElementById("btnMinPositiveNumber");

// State
let arr = [];

// helper 
const showResult = (rs) => {
    outputConsole.innerHTML = `> ${rs}`;
};

// Render Array
const renderArr = () => {
    if (arr.length === 0) {
        displayArr.innerHTML = `<span class="text-sm text-slate-400 italic">Mảng đang trống...</span>`;
        return;
    }

    let arrHtml = "";
    for (let i = 0; i < arr.length; i++) {
        arrHtml += `<span class="inline-flex items-center justify-center px-2.5 py-1 text-sm font-semibold bg-blue-50 text-blue-600 rounded-md border border-blue-100">${arr[i]}</span>`
    }
    displayArr.innerHTML = arrHtml;
}

// Tổng số dương
const totalPositive = () => {
    let positiveNumber = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) positiveNumber += arr[i];
    }
    showResult(`Tổng các số dương trong mảng là: <b class="text-white">${positiveNumber}</b>`);
}

// đếm số dương
const countPositiveNumber = () => {
    let countPositive = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) countPositive++;
    }
    showResult(`Số lượng số dương có trong mảng là: <b class="text-white">${countPositive}</b>`);
}

// Số nhỏ nhất
const minNumber = () => {
    if (arr.length === 0) return showResult("Mảng chưa có phần tử nào!");
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (min > arr[i]) min = arr[i];
    }
    showResult(`Số nhỏ nhất trong mảng là: <b class="text-white">${min}</b>`);
}

// Số dương nhỏ nhất
const minPositiveNumber = () => {
    let minpositive = Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0 && arr[i] < minpositive) {
            minpositive = arr[i];
        }
    }
    if (minpositive === Infinity) {
        showResult("Không có số dương nào trong mảng! (-1)");
    } else {
        showResult(`Số dương nhỏ nhất trong mảng là: <b class="text-white">${minpositive}</b>`);
    }
}

// Đổi chỗ 
const swap = () => {
    let indexA = Number(positionA.value) - 1;
    let indexB = Number(positionB.value) - 1;

    // data validation cơ bản 
    if (isNaN(indexA) || isNaN(indexB) || indexA < 0 || indexB < 0 || indexA >= arr.length || indexB >= arr.length) {
        showResult("<span class='text-rose-400'>Vị trí nhập vào không hợp lệ hoặc vượt quá độ dài mảng!</span>");
        return;
    }

    let temp = arr[indexA];
    arr[indexA] = arr[indexB];
    arr[indexB] = temp;

    renderArr();

    showResult(`Đã hoán đổi vị trí thứ ${indexA + 1} và vị trí thứ ${indexB + 1} thành công.`);
    positionA.value = "";
    positionB.value = "";
}

// sắp xếp tăng dần
const ascArr = () => {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) {
                let temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }
    renderArr();
    showResult("Đã sắp xếp mảng theo thứ tự tăng dần.");
}

// số nguyên tố đầu tiên
const primeNumber = () => {
    let prime = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 1) {
            let count = 0;
            for (let j = 1; j <= arr[i]; j++) {
                if (arr[i] % j === 0) count++;
            }
            if (count === 2) {
                prime = arr[i];
                break;
            }
        }
    }
    if (prime === 0) showResult("Không có số nguyên tố nào trong mảng! (-1)");
    else showResult(`Số nguyên tố đầu tiên xuất hiện là: <b class="text-white">${prime}</b>`);
}

// đếm số nguyên
const integerNumber = () => {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 1 === 0) count++;
    }
    if (count !== 0) showResult(`Có tất cả <b class="text-white">${count}</b> số nguyên trong mảng.`);
    else showResult("Không có số nguyên nào trong mảng! (-1)");
}

// So sánh số lượng âm và dương
const comparePositiveAndNegative = () => {
    let countPositive = 0;
    let countNegative = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) countPositive++;
        if (arr[i] < 0) countNegative++;
    }

    let txtSoSanh = "";
    if (countPositive > countNegative) txtSoSanh = "Số dương > Số âm";
    else if (countPositive < countNegative) txtSoSanh = "Số âm > Số dương";
    else txtSoSanh = "Số lượng số âm và dương bằng nhau";

    showResult(`Kết quả so sánh: <b class="text-white">${txtSoSanh}</b> (Có ${countPositive} số dương, ${countNegative} số âm)`);
}

// Event click 
btnSubmit.addEventListener("click", () => {
    if (arrInput.value.trim() === "") return;
    arr.push(Number(arrInput.value));
    renderArr();
    showResult(`Đã thêm phần tử ${arrInput.value} vào mảng.`);
    arrInput.value = "";
});

// enter để submit (làm thêm cho đẹp hoi)
arrInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") btnSubmit.click();
});

btnTotalPositive.addEventListener("click", totalPositive);
btnCountPositive.addEventListener("click", countPositiveNumber);
btnMinNumber.addEventListener("click", minNumber);
btnMinPositiveNumber.addEventListener("click", minPositiveNumber);
btnSwap.addEventListener("click", swap);
btnAsc.addEventListener("click", ascArr);
btnPrime.addEventListener("click", primeNumber);
btnInteger.addEventListener("click", integerNumber);
btnCompare.addEventListener("click", comparePositiveAndNegative);

// init 
renderArr();
