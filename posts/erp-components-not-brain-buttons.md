<!-- SIMPLE -->
# N1、N2、P3 不是大腦裡的三個按鈕：ERP 成分是怎麼來的？

看到研究寫「運動後 N2 變小」或「P3 變大」，很容易立刻翻譯成「抑制力下降」或「注意力提升」。但這樣通常跳得太快。

**N1、N2、P3 不是藏在大腦裡、各自負責一項心理功能的按鈕。** 它們是研究者把連續 EEG 依事件切段、整理和平均後，在特定時間與頭皮位置觀察到的波形特徵。成分的意義必須回到作業、比較條件、時間範圍、頭皮分布和其他測量一起判斷（[Luck, 2014](https://mitpress.mit.edu/9780262525855/an-introduction-to-the-event-related-potential-technique/)）。

如果還不熟悉電極實際量到的訊號，可以先讀 [EEG 到底量到什麼？](#/post/what-does-scalp-eeg-measure)

## ERP 是怎麼做出來的？

受試者看圖片、判斷箭頭或等待停止訊號時，EEG 會持續記錄頭皮電位差。原始曲線同時混合刺激處理、準備按鍵、眼動、肌肉活動、前後事件的殘留及背景波動。研究者通常經過以下步驟：

| 步驟 | 做了什麼 | 為什麼重要 |
|---|---|---|
| 記錄事件 | 在刺激或反應發生時留下時間標記 | 知道要以哪一刻為中心 |
| 切段 | 擷取事件前後的一小段 EEG | 把每次事件排成可比較的試次 |
| 基線校正 | 以事件前的一段時間作為相對基準 | 降低試次起始位準差異 |
| 處理偽影 | 檢查眨眼、眼動、肌電、壞道等 | 降低非目標訊號的干擾 |
| 分條件平均 | 對齊同一條件的多個試次後平均 | 估計與事件穩定相關的波形 |
| 比較條件 | 比較不同刺激、反應或時間點 | 檢驗事前的研究假設 |

如果某項反應每次都大致在事件後的相近時間出現，對齊平均後比較容易保留下來；沒有穩定對齊的活動則可能部分抵銷。但平均不保證留下來的全是真正腦訊號，也不保證所有重要神經活動都會保留。

## N、P 和數字代表什麼？

- **N** 表示相對於目前參考方式呈現負向偏轉。
- **P** 表示相對正向偏轉。
- **數字** 可能來自大約出現的時間，也可能表示同方向偏轉的先後順序。

所以 N2 不是「第二個負向心理功能」，P3 也不是固定時刻啟動的第三個正向模組。同名成分在不同作業、受試者和分析方法下，時間與頭皮分布可能不同。

一條 ERP 曲線也常是多種活動重疊的結果。看見刺激、辨識內容、注意轉移、作決定與準備動作可能在時間上交疊；曲線上的一個波峰，未必只來自一項歷程。

## 為什麼不能把 N2 直接翻成「抑制」？

N2 常出現在衝突、不符合預期、低機率事件及需要控制反應的作業，但不同情境中的 N2 不一定代表相同機制（[Folstein & Van Petten, 2008](https://doi.org/10.1111/j.1469-8986.2007.00602.x)）。P3 也會受到注意、刺激機率、情境更新、決策與反應需求影響（[Polich, 2007](https://doi.org/10.1016/j.clinph.2007.04.019)）。

較穩健的說法是：

> 在這個作業與比較條件下，某個時間範圍和頭皮區域出現了電位差異；這項差異與研究假設中的某項歷程相容，但不是那項歷程的唯一證明。

## 振幅較大，不一定代表能力較好

ERP 振幅會受多個重疊成分、刺激機率、作業難度、注意狀態、保留試次數、資料雜訊、參考、濾波、基線與個體解剖差異影響。因此「振幅變大」不能自動翻譯成「大腦更努力」或「功能更好」；「潛伏期變早」也不一定代表整個認知歷程都加快。

研究者還要問測量本身有多精確。Standardized Measurement Error（SME）可針對真正使用的振幅或潛伏期指標，估計各受試者的 ERP 測量誤差，而不是只用一個籠統的雜訊分數（[Luck et al., 2021](https://doi.org/10.1111/psyp.13793)）。

## ERP 與時頻分析看的是不同面向

ERP 平均強調與事件時間穩定對齊的電位變化。有些腦部節律會因事件增強或減弱，但每次出現的相位不完全一樣；它們可能在平均時被抵銷，較適合先分析單試次的頻率內容，再做時頻比較（[Makeig et al., 2004](https://doi.org/10.1016/j.tics.2004.03.008)）。

所以 ERP 沒有差異，不等於事件沒有影響腦部活動；時頻有差異，也不保證 ERP 一定改變。

## 閱讀 ERP 研究時，先問六題

1. 研究者比較哪兩個條件？
2. 成分的時間窗和頭皮區域是否事先決定？
3. 每位受試者各條件保留多少可用試次？
4. 濾波、基線、參考與偽影處理怎麼做？
5. 行為、自陳或其他生理指標是否支持相同解讀？
6. 作者是在描述資料，還是把成分直接等同於心理功能？

以本站的 [單次運動、情緒圖片與側翼作業研究](#/post/acute-exercise-implicit-emotion-flanker-erp)為例，N1 差異改變而反應時間沒有同步改變，不是邏輯矛盾。較精確的解讀是：早期事件相關神經活動和最後可觀察的行為表現，可能反映不同層級的歷程。

若想了解清理資料時有哪些關鍵決定，可接著閱讀 [EEG 前處理不是按下按鈕](#/post/eeg-preprocessing-principles)。

## 一句話帶走

**ERP 是從多次事件中估計出的時間鎖定電位變化，不是心理功能的直接讀數。** 成分名稱只是起點；真正的解讀來自作業設計、比較條件、資料品質、分析選擇，以及多種證據是否共同支持同一個說法。

## 參考文獻（APA 7th）

- Folstein, J. R., & Van Petten, C. (2008). Influence of cognitive control and mismatch on the N2 component of the ERP: A review. *Psychophysiology, 45*(1), 152–170. https://doi.org/10.1111/j.1469-8986.2007.00602.x
- Luck, S. J. (2014). *An introduction to the event-related potential technique* (2nd ed.). MIT Press. https://mitpress.mit.edu/9780262525855/an-introduction-to-the-event-related-potential-technique/
- Luck, S. J., Stewart, A. X., Simmons, A. M., & Rhemtulla, M. (2021). Standardized measurement error: A universal metric of data quality for averaged event-related potentials. *Psychophysiology, 58*(6), e13793. https://doi.org/10.1111/psyp.13793
- Makeig, S., Debener, S., Onton, J., & Delorme, A. (2004). Mining event-related brain dynamics. *Trends in Cognitive Sciences, 8*(5), 204–210. https://doi.org/10.1016/j.tics.2004.03.008
- Polich, J. (2007). Updating P300: An integrative theory of P3a and P3b. *Clinical Neurophysiology, 118*(10), 2128–2148. https://doi.org/10.1016/j.clinph.2007.04.019

<!-- PROFESSIONAL -->
# N1、N2、P3 不是大腦裡的三個按鈕：從連續 EEG 到可檢驗的 ERP 指標

## ERP 是估計量，不是藏在原始資料裡的固定物件

事件相關電位是連續 EEG 經事件對齊、分段、前處理及跨試次彙整後得到的電位估計。它強調和事件具有穩定時間關係的活動，不能被視為單一神經源或單一心理操作的直接讀值（[Luck, 2014](https://mitpress.mit.edu/9780262525855/an-introduction-to-the-event-related-potential-technique/)）。

只有當目標活動在各試次具有足夠一致的時間與極性，平均才容易保留它。非時間鎖定活動、潛伏期變異、振幅變異及重疊歷程都會影響結果。因此 ERP 是帶有不確定性的統計摘要，而不是沒有誤差的「真實波形」。

## 從連續資料到 ERP 的推論鏈

一個可解釋的 ERP 分析至少需要清楚交代：

1. **事件定義**：刺激、反應或回饋的標記是否正確同步。
2. **分段範圍**：epoch 是否包含前一事件或下一反應的重疊活動。
3. **基線策略**：基線是相對校正區間，不是沒有腦活動的生理零點。
4. **濾波設定**：截止頻率、濾波器類型、階數與方向可能改變波形形狀與時間。
5. **參考方式**：重參考會改變所有通道的數值與頭皮分布。
6. **偽影處理**：眨眼、眼動、肌電、動作與壞道如何辨認、排除或修正。
7. **試次保留**：不同條件的試次數與雜訊程度是否可比。
8. **量化規則**：測量平均振幅、峰值、潛伏期、面積或差分波的理由。
9. **統計搜尋空間**：時間點、通道與條件的多重比較如何控制。

EEG／MEG 報告指南強調，這些選擇不是附錄中的技術細節，而是影響結論可重現性與可解釋性的核心資訊（[Keil et al., 2014](https://doi.org/10.1111/psyp.12147)）。

## 成分是操作化結果，不是一對一心理模組

N1、N2、P3 等名稱通常結合極性、時間或出現順序，但名稱本身不提供唯一的生成源或心理意義。

### 成分會在時間上重疊

在某一時窗量到的電壓可能是早期成分尾端、目標成分與較晚成分起始的線性組合。差分波可去除兩條件共有的活動，但也會保留兩條件間所有其他系統性差異，不能自動隔離唯一歷程。

### 一個歷程可能影響多個成分，同一成分也可能反映多種操作

注意、衝突、記憶更新與反應準備不一定只改變一個波峰。相反地，N2 會受到控制需求、知覺不匹配、刺激機率與作業結構影響（[Folstein & Van Petten, 2008](https://doi.org/10.1111/j.1469-8986.2007.00602.x)）；P3 的振幅與潛伏期也會隨刺激評估、機率、任務相關性和情境更新改變（[Polich, 2007](https://doi.org/10.1016/j.clinph.2007.04.019)）。

### 頭皮位置不等於正下方腦區

體積傳導使多個來源的電場在頭皮混合；一個電極的位置不能直接指定訊號來自其下方皮質。完整物理背景可見 [EEG 到底量到什麼？](#/post/what-does-scalp-eeg-measure)

因此，成分的操作性定義應包含比較條件、時間窗、電極或區域、量化方式及預期方向，而不只是「N2」或「P3」標籤。

## 相位鎖定與非相位鎖定活動

跨試次 ERP 平均主要保留相對事件具有穩定相位或時序的活動。事件也可能改變某頻帶的功率，但其相位在每個試次不一致；這類誘發活動可能在電壓平均中抵銷，卻能在單試次時頻分解後被觀察到（[Makeig et al., 2004](https://doi.org/10.1016/j.tics.2004.03.008)）。

| 分析 | 主要保留的資訊 | 常見限制 |
|---|---|---|
| ERP | 與事件時間穩定對齊的電位變化 | 可能掩蓋非相位鎖定活動與單試次變異 |
| 時頻分析 | 事件相關功率、相位及節律變化 | 時間與頻率解析度互相制約，也受基線與邊界影響 |
| 單試次模型 | 試次間變異與行為共變 | 對資料品質、模型規格與試次數要求較高 |

## ICA 是分解模型，不是自動清潔按鈕

ICA 將多通道資料分解成統計上較獨立的成分，常用來辨認眼動或肌肉活動。它並不知道何者是「腦」、何者是「雜訊」；結果取決於資料秩、前處理、輸入品質與模型假設（[Delorme & Makeig, 2004](https://doi.org/10.1016/j.jneumeth.2003.10.009)）。

研究報告應保留 ICA 輸入資料、資料秩、通道處理方式、排除哪些成分及其依據，並檢查移除前後的頭皮圖、頻譜與時間特徵。完整流程可見 [EEG 前處理不是按下按鈕](#/post/eeg-preprocessing-principles)。

## 資料品質要對準實際測量值

只報告「每條件至少保留若干試次」不足以表示測量精確。平均振幅、峰值振幅與峰值潛伏期對雜訊的敏感度不同。SME 針對研究真正使用的振幅或潛伏期指標，估計各受試者的測量精確度，因此比通用雜訊指標更貼近最終推論（[Luck et al., 2021](https://doi.org/10.1111/psyp.13793)）。

研究者宜報告各條件保留試次的分布、主要 ERP 指標的 SME、排除規則、條件間品質差異，以及結果對合理前處理選擇是否穩健。

## 大型時空資料的多重比較問題

ERP 同時包含大量時間點、電極與條件。若先檢查所有位置，再只報告顯著區域，第一類錯誤會膨脹。預先設定時窗與感興趣區域、在獨立資料上定義量測，或採用適當的 mass-univariate 方法，都能降低選擇性報告風險（[Fields & Kuperberg, 2020](https://doi.org/10.1111/psyp.13468)）。

叢集式置換檢定顯示一個時空叢集達到整體顯著，不表示其中每個電極或每一毫秒都能分別宣稱顯著，也不能把叢集邊界直接當成效果精確的起迄時間。

## 對運動—情緒—認知研究的實際意義

以 [單次運動、隱性情緒與側翼作業研究](#/post/acute-exercise-implicit-emotion-flanker-erp)為例，若 N1 條件差異改變，但反應時間、自陳或較晚 ERP 指標沒有同步改變，至少可能表示：早期處理改變但尚未轉化為行為、ERP 較敏感、結果受重疊成分或資料品質影響，或估計仍需獨立重現。

專業寫法不應是「運動改善了 N1，因此改善情緒控制」，而可寫成：

> 在預先指定的時窗與頭皮區域，A 條件相對 B 條件的平均振幅出現差異。依據作業操作與既有文獻，此結果與 X 歷程改變相容；但因該成分也可能受 Y 與 Z 影響，且行為結果未提供相同方向的證據，因此不能把此電位差異視為 X 的直接或唯一量測。

這種寫法把觀察、理論與不確定性分開，也更接近 ERP 真正能支持的推論。

## 參考文獻（APA 7th）

- Delorme, A., & Makeig, S. (2004). EEGLAB: An open source toolbox for analysis of single-trial EEG dynamics including independent component analysis. *Journal of Neuroscience Methods, 134*(1), 9–21. https://doi.org/10.1016/j.jneumeth.2003.10.009
- Fields, E. C., & Kuperberg, G. R. (2020). Having your cake and eating it too: Flexibility and power with mass univariate statistics for ERP data. *Psychophysiology, 57*(2), e13468. https://doi.org/10.1111/psyp.13468
- Folstein, J. R., & Van Petten, C. (2008). Influence of cognitive control and mismatch on the N2 component of the ERP: A review. *Psychophysiology, 45*(1), 152–170. https://doi.org/10.1111/j.1469-8986.2007.00602.x
- Keil, A., Debener, S., Gratton, G., Junghöfer, M., Kappenman, E. S., Luck, S. J., Luu, P., Miller, G. A., & Yee, C. M. (2014). Committee report: Publication guidelines and recommendations for studies using electroencephalography and magnetoencephalography. *Psychophysiology, 51*(1), 1–21. https://doi.org/10.1111/psyp.12147
- Luck, S. J. (2014). *An introduction to the event-related potential technique* (2nd ed.). MIT Press. https://mitpress.mit.edu/9780262525855/an-introduction-to-the-event-related-potential-technique/
- Luck, S. J., Stewart, A. X., Simmons, A. M., & Rhemtulla, M. (2021). Standardized measurement error: A universal metric of data quality for averaged event-related potentials. *Psychophysiology, 58*(6), e13793. https://doi.org/10.1111/psyp.13793
- Makeig, S., Debener, S., Onton, J., & Delorme, A. (2004). Mining event-related brain dynamics. *Trends in Cognitive Sciences, 8*(5), 204–210. https://doi.org/10.1016/j.tics.2004.03.008
- Polich, J. (2007). Updating P300: An integrative theory of P3a and P3b. *Clinical Neurophysiology, 118*(10), 2128–2148. https://doi.org/10.1016/j.clinph.2007.04.019
