function checkWellness() {
    var stressText = document.getElementById('stressField').value;
    var sleepText = document.getElementById('sleepField').value;
    var resultField = document.getElementById('resultField');

    // 輸入檢查：空白
    if (stressText.trim() === "" || sleepText.trim() === "") {
        resultField.value = "請先輸入今日壓力指數與昨晚睡眠時數，再按「立即檢測」。";
        resultField.style.color = "#a12424";
        return;
    }

    var stress = parseFloat(stressText);
    var sleep = parseFloat(sleepText);

    // 輸入檢查：必須是數字
    if (isNaN(stress) || isNaN(sleep)) {
        resultField.value = "請輸入有效數字：壓力指數 1 至 10，睡眠時數 0 至 24。";
        resultField.style.color = "#a12424";
        return;
    }

    // 輸入檢查：範圍
    if (stress < 1 || stress > 10) {
        resultField.value = "壓力指數請輸入 1 至 10 之間的數字（1 分代表極輕鬆，10 分代表極大壓力）。";
        resultField.style.color = "#a12424";
        return;
    }
    if (sleep < 0 || sleep > 24) {
        resultField.value = "睡眠時數請輸入 0 至 24 之間的數字（例如 7.5）。";
        resultField.style.color = "#a12424";
        return;
    }

    // 計算「身心負荷指數」 (公式：壓力指數 * 10 - 睡眠時數 * 5)
    // 分數越高代表身心越疲勞，需要更多正念放鬆
    var loadScore = (stress * 10) - (sleep * 5);


    if (loadScore <= 15.0) {
        resultField.value = "負荷指數: " + loadScore.toFixed(1) + " (狀態極佳！建議寫下『三件好事』感恩日記，延續正向情緒)";
        resultField.style.color = "#2e7d32";

    } else if (loadScore <= 45.0) {
        resultField.value = "負荷指數: " + loadScore.toFixed(1) + " (輕度壓力！建議進行 5 分鐘『正念呼吸法』，專注當下吸氣與呼氣)";
        resultField.style.color = "#d97706";

    } else {
        resultField.value = "負荷指數: " + loadScore.toFixed(1) + " (身心過勞！請放下手機進行 15 分鐘『身體掃描』並提早休息)";
        resultField.style.color = "#FF0000";
    }
}
