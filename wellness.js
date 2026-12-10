function checkWellness() {
    var stressText = document.getElementById('stressField').value;
    var sleepText = document.getElementById('sleepField').value;

    var stress = parseFloat(stressText);
    var sleep = parseFloat(sleepText);

    // 計算「身心負荷指數」 (公式：壓力指數 * 10 - 睡眠時數 * 5)
    // 分數越高代表身心越疲勞，需要更多正念放鬆
    var loadScore = (stress * 10) - (sleep * 5);


    if (loadScore <= 15.0) {
        document.getElementById('resultField').value = "負荷指數: " + loadScore.toFixed(1) + " (狀態極佳！建議寫下『三件好事』感恩日記，延續正向情緒)";
        document.getElementById('resultField').style.color = "#2e7d32";

    } else if (loadScore <= 45.0) {
        document.getElementById('resultField').value = "負荷指數: " + loadScore.toFixed(1) + " (輕度壓力！建議進行 5 分鐘『正念呼吸法』，專注當下吸氣與呼氣)";
        document.getElementById('resultField').style.color = "#d97706";
        
    } else {
        document.getElementById('resultField').value = "負荷指數: " + loadScore.toFixed(1) + " (身心過勞！請放下手機進行 15 分鐘『身體掃描』並提早休息)";
        document.getElementById('resultField').style.color = "#FF0000";
    }
}
