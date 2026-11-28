import { createHash } from "node:crypto";
import { realpathSync } from "node:fs";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
//#region src/data/live-config.js
var live_config_default = {
	"spreadsheetId": "1stFDS_18dulhc96CSybYdXDk3RyvMvsSO9HxPkTvB4g",
	"masterSheetId": 404672457,
	"modelSheetId": 552477419,
	"feedSheetId": 907270027,
	"feedSheetName": "Данные сайта",
	"feedRange": "B2:AU4164",
	"schemaVersion": 12,
	"protocolVersion": 1,
	"pollMs": 15e3,
	"timeoutMs": 3e4,
	"staleMs": 45e3,
	"dateEncoding": "Числовые даты передаются серийным номером Google Sheets / Excel, дата отсчёта 1899-12-30; поля даты преобразуются в ГГГГ-ММ-ДД",
	"valueEncoding": {
		"z:": "Пустая ячейка",
		"s:": "Строка",
		"n:": "Число в десятичной записи",
		"b:": "Логическое значение 0 или 1",
		"e:": "Ошибка исходной ячейки"
	},
	"blocks": [
		{
			"key": "snapshot",
			"sheet": "Реестр инициатив",
			"sourceRange": "A1:L1",
			"firstSourceRow": 1,
			"firstSourceColumn": 1,
			"feedFirst": 1,
			"feedLast": 1,
			"columns": 12
		},
		{
			"key": "initiatives",
			"sheet": "Паспорта",
			"sourceRange": "A7:AT326",
			"firstSourceRow": 7,
			"firstSourceColumn": 1,
			"feedFirst": 2,
			"feedLast": 321,
			"columns": 46
		},
		{
			"key": "plan",
			"sheet": "Реестр инициатив",
			"sourceRange": "A261:G1100",
			"firstSourceRow": 261,
			"firstSourceColumn": 1,
			"feedFirst": 322,
			"feedLast": 1161,
			"columns": 7
		},
		{
			"key": "resources",
			"sheet": "Реестр инициатив",
			"sourceRange": "A1121:L1420",
			"firstSourceRow": 1121,
			"firstSourceColumn": 1,
			"feedFirst": 1162,
			"feedLast": 1461,
			"columns": 12
		},
		{
			"key": "decisions",
			"sheet": "Реестр инициатив",
			"sourceRange": "A1441:G1740",
			"firstSourceRow": 1441,
			"firstSourceColumn": 1,
			"feedFirst": 1462,
			"feedLast": 1761,
			"columns": 7
		},
		{
			"key": "actuals",
			"sheet": "Реестр инициатив",
			"sourceRange": "A1771:K1970",
			"firstSourceRow": 1771,
			"firstSourceColumn": 1,
			"feedFirst": 1762,
			"feedLast": 1961,
			"columns": 11
		},
		{
			"key": "capacity",
			"sheet": "Реестр инициатив",
			"sourceRange": "A1992:K1999",
			"firstSourceRow": 1992,
			"firstSourceColumn": 1,
			"feedFirst": 1962,
			"feedLast": 1969,
			"columns": 11
		},
		{
			"key": "tracker",
			"sheet": "Реестр инициатив",
			"sourceRange": "A2036:L2043",
			"firstSourceRow": 2036,
			"firstSourceColumn": 1,
			"feedFirst": 1970,
			"feedLast": 1977,
			"columns": 12
		},
		{
			"key": "ledger",
			"sheet": "Свод инициатив",
			"sourceRange": "A2091:M2410",
			"firstSourceRow": 2091,
			"firstSourceColumn": 1,
			"feedFirst": 1978,
			"feedLast": 2297,
			"columns": 13
		},
		{
			"key": "previous_meta",
			"sheet": "Реестр инициатив",
			"sourceRange": "A2325:I2325",
			"firstSourceRow": 2325,
			"firstSourceColumn": 1,
			"feedFirst": 2298,
			"feedLast": 2298,
			"columns": 9
		},
		{
			"key": "previousSnapshot",
			"sheet": "Реестр инициатив",
			"sourceRange": "A2330:L2549",
			"firstSourceRow": 2330,
			"firstSourceColumn": 1,
			"feedFirst": 2299,
			"feedLast": 2518,
			"columns": 12
		},
		{
			"key": "parameters",
			"sheet": "Модель эффекта",
			"sourceRange": "A20:K100",
			"firstSourceRow": 20,
			"firstSourceColumn": 1,
			"feedFirst": 2519,
			"feedLast": 2599,
			"columns": 11
		},
		{
			"key": "levers",
			"sheet": "Модель эффекта",
			"sourceRange": "A111:AF430",
			"firstSourceRow": 111,
			"firstSourceColumn": 1,
			"feedFirst": 2600,
			"feedLast": 2919,
			"columns": 32
		},
		{
			"key": "staff",
			"sheet": "Модель эффекта",
			"sourceRange": "A464:I506",
			"firstSourceRow": 464,
			"firstSourceColumn": 1,
			"feedFirst": 2920,
			"feedLast": 2962,
			"columns": 9
		},
		{
			"key": "annualHistory",
			"sheet": "Модель эффекта",
			"sourceRange": "A645:K666",
			"firstSourceRow": 645,
			"firstSourceColumn": 1,
			"feedFirst": 2963,
			"feedLast": 2984,
			"columns": 11
		},
		{
			"key": "stageDeadlines",
			"sheet": "Паспорта",
			"sourceRange": "AU7:AY326",
			"firstSourceRow": 7,
			"firstSourceColumn": 47,
			"feedFirst": 2989,
			"feedLast": 3308,
			"columns": 5
		},
		{
			"key": "productionInputJSON",
			"sheet": "Модель эффекта",
			"sourceRange": "A1200:A1200",
			"firstSourceRow": 1200,
			"firstSourceColumn": 1,
			"feedFirst": 3313,
			"feedLast": 3313,
			"columns": 1
		},
		{
			"key": "basketInput",
			"sheet": "Модель эффекта",
			"sourceRange": "A1210:L1239",
			"firstSourceRow": 1210,
			"firstSourceColumn": 1,
			"feedFirst": 3314,
			"feedLast": 3343,
			"columns": 12
		},
		{
			"key": "basketCalc",
			"sheet": "Модель эффекта",
			"sourceRange": "A1250:L1279",
			"firstSourceRow": 1250,
			"firstSourceColumn": 1,
			"feedFirst": 3344,
			"feedLast": 3373,
			"columns": 12
		},
		{
			"key": "productionCapacity",
			"sheet": "Модель эффекта",
			"sourceRange": "A1290:L1319",
			"firstSourceRow": 1290,
			"firstSourceColumn": 1,
			"feedFirst": 3374,
			"feedLast": 3403,
			"columns": 12
		},
		{
			"key": "mechanisms",
			"sheet": "Модель эффекта",
			"sourceRange": "A1330:D1352",
			"firstSourceRow": 1330,
			"firstSourceColumn": 1,
			"feedFirst": 3404,
			"feedLast": 3426,
			"columns": 4
		},
		{
			"key": "basketSettings",
			"sheet": "Модель эффекта",
			"sourceRange": "A1370:C1386",
			"firstSourceRow": 1370,
			"firstSourceColumn": 1,
			"feedFirst": 3427,
			"feedLast": 3443,
			"columns": 3
		},
		{
			"key": "basketResult",
			"sheet": "Модель эффекта",
			"sourceRange": "A1400:D1421",
			"firstSourceRow": 1400,
			"firstSourceColumn": 1,
			"feedFirst": 3444,
			"feedLast": 3465,
			"columns": 4
		},
		{
			"key": "effectMethod",
			"sheet": "Модель эффекта",
			"sourceRange": "A1440:D1457",
			"firstSourceRow": 1440,
			"firstSourceColumn": 1,
			"feedFirst": 3466,
			"feedLast": 3483,
			"columns": 4
		},
		{
			"key": "basketSnapshots",
			"sheet": "Модель эффекта",
			"sourceRange": "A1480:L1506",
			"firstSourceRow": 1480,
			"firstSourceColumn": 1,
			"feedFirst": 3484,
			"feedLast": 3510,
			"columns": 12
		},
		{
			"key": "digitalLayers",
			"sheet": "Паспорта",
			"sourceRange": "AZ7:AZ326",
			"firstSourceRow": 7,
			"firstSourceColumn": 52,
			"feedFirst": 3515,
			"feedLast": 3834,
			"columns": 1
		},
		{
			"key": "priorityInputs",
			"sheet": "Паспорта",
			"sourceRange": "BA7:BF326",
			"firstSourceRow": 7,
			"firstSourceColumn": 53,
			"feedFirst": 3839,
			"feedLast": 4158,
			"columns": 6
		},
		{
			"key": "annualActualInputJSON",
			"sheet": "Модель эффекта",
			"sourceRange": "A1550:A1550",
			"firstSourceRow": 1550,
			"firstSourceColumn": 1,
			"feedFirst": 4163,
			"feedLast": 4163,
			"columns": 1
		}
	],
	"sourceOrigin": {
		"row": 0,
		"column": 0
	},
	"transportOrigin": {
		"row": 1,
		"column": 1
	},
	"actualBlocks": {
		"initiatives": {
			"sheetName": "Реестр инициатив",
			"sheetId": 404672457,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 7,
			"logicalFirstColumn": 1,
			"sourceRange": "B2:BJ174"
		},
		"plan": {
			"sheetName": "План инициатив",
			"sheetId": 807030001,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 261,
			"logicalFirstColumn": 1
		},
		"resources": {
			"sheetName": "Ресурсы инициатив",
			"sheetId": 807030002,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1121,
			"logicalFirstColumn": 1
		},
		"decisions": {
			"sheetName": "Решения",
			"sheetId": 807030003,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1441,
			"logicalFirstColumn": 1
		},
		"actuals": {
			"sheetName": "Фактический эффект",
			"sheetId": 807030004,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1771,
			"logicalFirstColumn": 1
		},
		"capacity": {
			"sheetName": "Мощность ИТ",
			"sheetId": 807030005,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1992,
			"logicalFirstColumn": 1
		},
		"tracker": {
			"sheetName": "Трекер портфеля",
			"sheetId": 807030006,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 2036,
			"logicalFirstColumn": 1
		},
		"ledger": {
			"sheetName": "Расчёт портфеля",
			"sheetId": 807030007,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 2091,
			"logicalFirstColumn": 1
		},
		"previousSnapshot": {
			"sheetName": "Предыдущий срез",
			"sheetId": 807030008,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 2330,
			"logicalFirstColumn": 1
		},
		"parameters": {
			"sheetName": "Параметры производства",
			"sheetId": 807030009,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 20,
			"logicalFirstColumn": 1
		},
		"levers": {
			"sheetName": "Расчёт эффекта",
			"sheetId": 552477419,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 111,
			"logicalFirstColumn": 1
		},
		"staff": {
			"sheetName": "Команда ИТ",
			"sheetId": 807030011,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 464,
			"logicalFirstColumn": 1
		},
		"annualHistory": {
			"sheetName": "Историческая база",
			"sheetId": 807030012,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 645,
			"logicalFirstColumn": 1
		},
		"mechanisms": {
			"sheetName": "Дерево факторов",
			"sheetId": 807030013,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1330,
			"logicalFirstColumn": 1
		},
		"basketInput": {
			"sheetName": "Корзина продукции",
			"sheetId": 807030015,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1210,
			"logicalFirstColumn": 1
		},
		"basketCalc": {
			"sheetName": "Расчёт корзины",
			"sheetId": 807030016,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1250,
			"logicalFirstColumn": 1
		},
		"productionCapacity": {
			"sheetName": "Мощность производства",
			"sheetId": 807030017,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1290,
			"logicalFirstColumn": 1
		},
		"stageDeadlines": {
			"sheetName": "Реестр инициатив",
			"sheetId": 404672457,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 51,
			"logicalFirstDataRow": 7,
			"logicalFirstColumn": 47,
			"sourceRange": "AY3:BC174"
		},
		"productionInputJSON": {
			"sheetName": "Калькулятор прибыли",
			"sheetId": 807030034,
			"headerRow": 2,
			"firstDataRow": 2,
			"firstColumn": 11,
			"logicalFirstDataRow": 1200,
			"logicalFirstColumn": 1
		},
		"basketSettings": {
			"sheetName": "Настройки корзины",
			"sheetId": 807030022,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1370,
			"logicalFirstColumn": 1
		},
		"basketResult": {
			"sheetName": "Результат корзины",
			"sheetId": 807030023,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1400,
			"logicalFirstColumn": 1
		},
		"effectMethod": {
			"sheetName": "Метод расчёта",
			"sheetId": 807030024,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1440,
			"logicalFirstColumn": 1
		},
		"basketSnapshots": {
			"sheetName": "Снимки корзины",
			"sheetId": 807030026,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"logicalFirstDataRow": 1480,
			"logicalFirstColumn": 1
		},
		"digitalLayers": {
			"sheetName": "Реестр инициатив",
			"sheetId": 404672457,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 56,
			"logicalFirstDataRow": 7,
			"logicalFirstColumn": 52,
			"sourceRange": "BD3:BD174"
		},
		"ideas": {
			"sheetName": "Новые идеи",
			"sheetId": 807030037,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 2,
			"sourceRange": "B2:BJ130"
		},
		"priorityInputs": {
			"sheetName": "Реестр инициатив",
			"sheetId": 404672457,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 57,
			"logicalFirstDataRow": 7,
			"logicalFirstColumn": 53,
			"sourceRange": "BE3:BJ174"
		},
		"annualActualInputJSON": {
			"sheetName": "Калькулятор прибыли",
			"sheetId": 807030034,
			"headerRow": 2,
			"firstDataRow": 3,
			"firstColumn": 11,
			"logicalFirstDataRow": 1550,
			"logicalFirstColumn": 1,
			"sourceRange": "K3"
		}
	},
	"sourceLayout": "Одна таблица на листе / заголовок B2",
	"settingsSheetId": 807030020,
	"transportColumns": 46,
	"masterColumns": 58,
	"detailedPlanGate": {
		"minimumStage": "L3",
		"launchDecision": "В работу"
	},
	"calculatorSheetId": 807030034,
	"currentStagePolicy": "Исходные проекты сохраняют факты исполнения; входящие идеи проходят анализ на L0",
	"structuralMergePolicy": "13 прежних кодов сохранены в aliases",
	"recordLocations": {
		"179": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 3
		},
		"180": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 4
		},
		"181": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 5
		},
		"182": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 6
		},
		"183": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 7
		},
		"184": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 8
		},
		"185": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 9
		},
		"186": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 10
		},
		"187": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 11
		},
		"188": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 12
		},
		"189": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 13
		},
		"190": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 14
		},
		"191": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 15
		},
		"192": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 16
		},
		"193": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 17
		},
		"194": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 18
		},
		"195": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 19
		},
		"196": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 20
		},
		"197": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 21
		},
		"198": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 22
		},
		"199": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 23
		},
		"200": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 24
		},
		"201": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 25
		},
		"202": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 26
		},
		"203": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 27
		},
		"204": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 28
		},
		"205": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 29
		},
		"206": {
			"sheetId": 807030037,
			"sheetName": "Новые идеи",
			"row": 30
		}
	},
	"ideasSheetId": 807030037,
	"ideasSheetName": "Новые идеи",
	"sourcePartitionPolicy": "ranges",
	"physicalColumns": {
		"404672457": {
			"code": "B",
			"title": "C",
			"stage": "D",
			"problem": "E",
			"solution": "F",
			"scope": "G",
			"initiative_lead": "H",
			"curator": "I",
			"transition_decision": "J",
			"return_reason": "K",
			"next_action": "L",
			"it_group": "M",
			"decision": "N",
			"net_2027": "O",
			"total_hours": "P",
			"admission": "Q",
			"action_due": "R",
			"updated_at": "S",
			"value_type": "T",
			"process": "U",
			"customer": "V",
			"benefit_owner": "W",
			"success": "X",
			"metric": "Y",
			"unit": "Z",
			"baseline": "AA",
			"baseline_period": "AB",
			"target": "AC",
			"target_date": "AD",
			"baseline_source": "AE",
			"annual_effect": "AF",
			"gross_2027": "AG",
			"one_off_2027": "AH",
			"run_2027": "AI",
			"effect_formula": "AJ",
			"first_effect_date": "AK",
			"effect_group": "AL",
			"effect_role": "AM",
			"approved_budget": "AN",
			"finance_status": "AO",
			"team": "AP",
			"dependency_codes": "AQ",
			"risk": "AR",
			"risk_action": "AS",
			"decision_reason": "AT",
			"priority": "AU",
			"updated_by": "AV",
			"sources": "AW",
			"missing": "AX",
			"due_l1": "AY",
			"due_l2": "AZ",
			"due_l3": "BA",
			"due_l4": "BB",
			"due_l5": "BC",
			"digital_layer": "BD",
			"priority_annual_ebitda": "BE",
			"priority_annual_depreciation": "BF",
			"priority_hour_rate": "BG",
			"priority_duration_months": "BH",
			"legal_required": "BI",
			"legal_basis": "BJ"
		},
		"807030037": {
			"code": "B",
			"title": "C",
			"stage": "D",
			"problem": "E",
			"solution": "F",
			"scope": "G",
			"initiative_lead": "H",
			"curator": "I",
			"transition_decision": "J",
			"return_reason": "K",
			"next_action": "L",
			"it_group": "M",
			"decision": "N",
			"net_2027": "O",
			"total_hours": "P",
			"admission": "Q",
			"action_due": "R",
			"updated_at": "S",
			"value_type": "T",
			"process": "U",
			"customer": "V",
			"benefit_owner": "W",
			"success": "X",
			"metric": "Y",
			"unit": "Z",
			"baseline": "AA",
			"baseline_period": "AB",
			"target": "AC",
			"target_date": "AD",
			"baseline_source": "AE",
			"annual_effect": "AF",
			"gross_2027": "AG",
			"one_off_2027": "AH",
			"run_2027": "AI",
			"effect_formula": "AJ",
			"first_effect_date": "AK",
			"effect_group": "AL",
			"effect_role": "AM",
			"approved_budget": "AN",
			"finance_status": "AO",
			"team": "AP",
			"dependency_codes": "AQ",
			"risk": "AR",
			"risk_action": "AS",
			"decision_reason": "AT",
			"priority": "AU",
			"updated_by": "AV",
			"sources": "AW",
			"missing": "AX",
			"due_l1": "AY",
			"due_l2": "AZ",
			"due_l3": "BA",
			"due_l4": "BB",
			"due_l5": "BC",
			"digital_layer": "BD",
			"priority_annual_ebitda": "BE",
			"priority_annual_depreciation": "BF",
			"priority_hour_rate": "BG",
			"priority_duration_months": "BH",
			"legal_required": "BI",
			"legal_basis": "BJ"
		}
	},
	"sourceLimits": {
		"maximumRecords": 500,
		"expectedRecords": 300,
		"transportCapacity": 320
	}
};
//#endregion
//#region src/data/schema.js
var schema_default = {
	"sheet": "Реестр инициатив",
	"header_row": 6,
	"first_data_row": 7,
	"last_data_row": 326,
	"columns": [
		{
			"section": "Обзор портфеля",
			"key": "code",
			"label": "Код",
			"type": "text",
			"width": 10,
			"column": "A"
		},
		{
			"section": "Обзор портфеля",
			"key": "title",
			"label": "Инициатива",
			"type": "text",
			"width": 36,
			"column": "B"
		},
		{
			"section": "Обзор портфеля",
			"key": "it_group",
			"label": "Команда внедрения",
			"type": "list",
			"width": 17,
			"column": "C"
		},
		{
			"section": "Обзор портфеля",
			"key": "initiative_lead",
			"label": "Ответственный за паспорт",
			"type": "text",
			"width": 20,
			"column": "D"
		},
		{
			"section": "Обзор портфеля",
			"key": "stage",
			"label": "Стадия",
			"type": "list",
			"width": 17,
			"column": "E"
		},
		{
			"section": "Обзор портфеля",
			"key": "decision",
			"label": "Решение портфеля",
			"type": "list",
			"width": 17,
			"column": "F"
		},
		{
			"section": "Обзор портфеля",
			"key": "net_2027",
			"label": "Поток 2027 до налога, млн руб",
			"type": "formula",
			"width": 16,
			"column": "G"
		},
		{
			"section": "Обзор портфеля",
			"key": "total_hours",
			"label": "Часы ИТ 2027",
			"type": "formula",
			"width": 13,
			"column": "H"
		},
		{
			"section": "Обзор портфеля",
			"key": "admission",
			"label": "Готовность",
			"type": "formula",
			"width": 26,
			"column": "I"
		},
		{
			"section": "Обзор портфеля",
			"key": "next_action",
			"label": "Ближайшее действие",
			"type": "text",
			"width": 32,
			"column": "J"
		},
		{
			"section": "Обзор портфеля",
			"key": "action_due",
			"label": "Срок действия",
			"type": "datetime",
			"width": 13,
			"column": "K"
		},
		{
			"section": "Обзор портфеля",
			"key": "updated_at",
			"label": "Обновлено",
			"type": "date",
			"width": 13,
			"column": "L"
		},
		{
			"section": "Паспорт инициативы",
			"key": "value_type",
			"label": "Главная ценность",
			"type": "list",
			"width": 24,
			"column": "M"
		},
		{
			"section": "Паспорт инициативы",
			"key": "process",
			"label": "Площадка / передел",
			"type": "text",
			"width": 29,
			"column": "N"
		},
		{
			"section": "Паспорт инициативы",
			"key": "customer",
			"label": "Заказчик / инициатор, ФИО",
			"type": "text",
			"width": 30,
			"column": "O"
		},
		{
			"section": "Паспорт инициативы",
			"key": "benefit_owner",
			"label": "Владелец эффекта, ФИО",
			"type": "text",
			"width": 30,
			"column": "P"
		},
		{
			"section": "Паспорт инициативы",
			"key": "problem",
			"label": "Проблема",
			"type": "text",
			"width": 48,
			"column": "Q"
		},
		{
			"section": "Паспорт инициативы",
			"key": "solution",
			"label": "Решение",
			"type": "text",
			"width": 48,
			"column": "R"
		},
		{
			"section": "Паспорт инициативы",
			"key": "scope",
			"label": "Результат и состав решения",
			"type": "text",
			"width": 48,
			"column": "S"
		},
		{
			"section": "Паспорт инициативы",
			"key": "success",
			"label": "Критерий приёмки",
			"type": "text",
			"width": 48,
			"column": "T"
		},
		{
			"section": "Паспорт инициативы",
			"key": "metric",
			"label": "Показатель успеха",
			"type": "text",
			"width": 30,
			"column": "U"
		},
		{
			"section": "Паспорт инициативы",
			"key": "unit",
			"label": "Единица показателя",
			"type": "text",
			"width": 18,
			"column": "V"
		},
		{
			"section": "Паспорт инициативы",
			"key": "baseline",
			"label": "База показателя",
			"type": "number",
			"width": 18,
			"column": "W"
		},
		{
			"section": "Паспорт инициативы",
			"key": "baseline_period",
			"label": "Период базы",
			"type": "text",
			"width": 22,
			"column": "X"
		},
		{
			"section": "Паспорт инициативы",
			"key": "target",
			"label": "Цель показателя",
			"type": "number",
			"width": 18,
			"column": "Y"
		},
		{
			"section": "Паспорт инициативы",
			"key": "target_date",
			"label": "Дата цели",
			"type": "date",
			"width": 20,
			"column": "Z"
		},
		{
			"section": "Паспорт инициативы",
			"key": "baseline_source",
			"label": "Источник базы",
			"type": "text",
			"width": 43,
			"column": "AA"
		},
		{
			"section": "Экономика инициативы",
			"key": "annual_effect",
			"label": "Годовой потенциал до затрат ИТ, млн руб",
			"type": "formula",
			"width": 22,
			"column": "AB"
		},
		{
			"section": "Экономика инициативы",
			"key": "gross_2027",
			"label": "Деньги 2027 до расходов, млн руб",
			"type": "formula",
			"width": 27,
			"column": "AC"
		},
		{
			"section": "Экономика инициативы",
			"key": "one_off_2027",
			"label": "Платежи внедрения 2027, млн руб",
			"type": "number",
			"width": 22,
			"column": "AD"
		},
		{
			"section": "Экономика инициативы",
			"key": "run_2027",
			"label": "Платежи сопровождения 2027, млн руб",
			"type": "number",
			"width": 24,
			"column": "AE"
		},
		{
			"section": "Экономика инициативы",
			"key": "effect_formula",
			"label": "Расчёт эффекта",
			"type": "text",
			"width": 48,
			"column": "AF"
		},
		{
			"section": "Экономика инициативы",
			"key": "first_effect_date",
			"label": "Начало операционного эффекта",
			"type": "date",
			"width": 23,
			"column": "AG"
		},
		{
			"section": "Экономика инициативы",
			"key": "effect_group",
			"label": "Код конечного эффекта",
			"type": "text",
			"width": 24,
			"column": "AH"
		},
		{
			"section": "Экономика инициативы",
			"key": "effect_role",
			"label": "Вклад в общий эффект",
			"type": "list",
			"width": 26,
			"column": "AI"
		},
		{
			"section": "Экономика инициативы",
			"key": "approved_budget",
			"label": "Утверждённый бюджет проекта, млн руб",
			"type": "number",
			"width": 28,
			"column": "AJ"
		},
		{
			"section": "Экономика инициативы",
			"key": "finance_status",
			"label": "Проверка эффекта",
			"type": "formula",
			"width": 24,
			"column": "AK"
		},
		{
			"section": "Команда и условия запуска",
			"key": "team",
			"label": "Команда и роли",
			"type": "text",
			"width": 30,
			"column": "AL"
		},
		{
			"section": "Команда и условия запуска",
			"key": "dependency_codes",
			"label": "Коды зависимостей",
			"type": "text",
			"width": 28,
			"column": "AM"
		},
		{
			"section": "Команда и условия запуска",
			"key": "risk",
			"label": "Главный риск",
			"type": "text",
			"width": 43,
			"column": "AN"
		},
		{
			"section": "Команда и условия запуска",
			"key": "risk_action",
			"label": "Действие и владелец риска",
			"type": "text",
			"width": 43,
			"column": "AO"
		},
		{
			"section": "Команда и условия запуска",
			"key": "decision_reason",
			"label": "Основание решения портфеля",
			"type": "text",
			"width": 45,
			"column": "AP"
		},
		{
			"section": "Команда и условия запуска",
			"key": "priority",
			"label": "Приоритет комитета",
			"type": "integer",
			"width": 21,
			"column": "AQ"
		},
		{
			"section": "Команда и условия запуска",
			"key": "updated_by",
			"label": "Запись обновил, ФИО",
			"type": "text",
			"width": 28,
			"column": "AR"
		},
		{
			"section": "Источники и полнота",
			"key": "sources",
			"label": "Источники и архив сведений",
			"type": "text",
			"width": 48,
			"column": "AS"
		},
		{
			"section": "Источники и полнота",
			"key": "missing",
			"label": "Полный перечень уточнений",
			"type": "formula",
			"width": 48,
			"column": "AT"
		},
		{
			"section": "Сроки стадий",
			"key": "due_l1",
			"label": "Срок L1",
			"type": "date",
			"width": 14,
			"column": "AU"
		},
		{
			"section": "Сроки стадий",
			"key": "due_l2",
			"label": "Срок L2",
			"type": "date",
			"width": 14,
			"column": "AV"
		},
		{
			"section": "Сроки стадий",
			"key": "due_l3",
			"label": "Срок L3",
			"type": "date",
			"width": 14,
			"column": "AW"
		},
		{
			"section": "Сроки стадий",
			"key": "due_l4",
			"label": "Срок L4",
			"type": "date",
			"width": 14,
			"column": "AX"
		},
		{
			"section": "Сроки стадий",
			"key": "due_l5",
			"label": "Срок L5",
			"type": "date",
			"width": 14,
			"column": "AY"
		},
		{
			"section": "Паспорт инициативы",
			"key": "digital_layer",
			"label": "Уровень цифровой трансформации",
			"type": "list",
			"width": 34,
			"column": "AZ"
		},
		{
			"section": "Приоритеты",
			"key": "priority_annual_ebitda",
			"label": "Годовой потенциал после затрат ИТ до амортизации, млн руб / год",
			"type": "number",
			"width": 25,
			"column": "BA"
		},
		{
			"section": "Приоритеты",
			"key": "priority_annual_depreciation",
			"label": "Дополнительная амортизация, млн руб/год",
			"type": "number",
			"width": 25,
			"column": "BB"
		},
		{
			"section": "Приоритеты",
			"key": "priority_hour_rate",
			"label": "Стоимость часа ИТ, руб",
			"type": "number",
			"width": 25,
			"column": "BC"
		},
		{
			"section": "Приоритеты",
			"key": "priority_duration_months",
			"label": "Срок реализации, мес",
			"type": "number",
			"width": 25,
			"column": "BD"
		},
		{
			"section": "Приоритеты",
			"key": "legal_required",
			"label": "Обязательство по закону",
			"type": "list",
			"width": 25,
			"column": "BE"
		},
		{
			"section": "Приоритеты",
			"key": "legal_basis",
			"label": "Основание и срок обязательства",
			"type": "text",
			"width": 25,
			"column": "BF"
		}
	],
	"key_column": {
		"code": "A",
		"title": "B",
		"it_group": "C",
		"initiative_lead": "D",
		"stage": "E",
		"decision": "F",
		"net_2027": "G",
		"total_hours": "H",
		"admission": "I",
		"next_action": "J",
		"action_due": "K",
		"updated_at": "L",
		"value_type": "M",
		"process": "N",
		"customer": "O",
		"benefit_owner": "P",
		"problem": "Q",
		"solution": "R",
		"scope": "S",
		"success": "T",
		"metric": "U",
		"unit": "V",
		"baseline": "W",
		"baseline_period": "X",
		"target": "Y",
		"target_date": "Z",
		"baseline_source": "AA",
		"annual_effect": "AB",
		"gross_2027": "AC",
		"one_off_2027": "AD",
		"run_2027": "AE",
		"effect_formula": "AF",
		"first_effect_date": "AG",
		"effect_group": "AH",
		"effect_role": "AI",
		"approved_budget": "AJ",
		"finance_status": "AK",
		"team": "AL",
		"dependency_codes": "AM",
		"risk": "AN",
		"risk_action": "AO",
		"decision_reason": "AP",
		"priority": "AQ",
		"updated_by": "AR",
		"sources": "AS",
		"missing": "AT",
		"due_l1": "AU",
		"due_l2": "AV",
		"due_l3": "AW",
		"due_l4": "AX",
		"due_l5": "AY",
		"digital_layer": "AZ",
		"priority_annual_ebitda": "BA",
		"priority_annual_depreciation": "BB",
		"priority_hour_rate": "BC",
		"priority_duration_months": "BD",
		"legal_required": "BE",
		"legal_basis": "BF"
	},
	"groups": [
		"1С",
		"Автоматика",
		"Инфраструктура",
		"Информационная безопасность",
		"Разработка",
		"Данные, аналитика и ИИ",
		"Проектный офис",
		"Руководство"
	],
	"detail_tables": {
		"plan": {
			"name": "Plan2027",
			"first": 261,
			"last": 1100,
			"header": 260,
			"columns": 7,
			"max_columns": 7
		},
		"resources": {
			"name": "Resource2027",
			"first": 1121,
			"last": 1420,
			"header": 1120,
			"columns": 12,
			"max_columns": 12
		},
		"decisions": {
			"name": "Decisions2027",
			"first": 1441,
			"last": 1740,
			"header": 1440,
			"columns": 7,
			"max_columns": 7
		},
		"actuals": {
			"name": "Actual2027",
			"first": 1771,
			"last": 1970,
			"header": 1770,
			"columns": 11,
			"max_columns": 11
		},
		"capacity": {
			"name": "Capacity2027",
			"header": 1991,
			"first": 1992,
			"last": 1999,
			"columns": 11,
			"max_columns": 11
		}
	},
	"effect_model": {
		"sheet": "Модель эффекта",
		"table": "Levers2027",
		"header": 110,
		"first": 111,
		"last": 430,
		"columns": 32,
		"max_columns": 32
	},
	"team_model": {
		"sheet": "Модель эффекта",
		"table": "Team2027",
		"header": 463,
		"first": 464,
		"last": 506,
		"columns": 9,
		"max_columns": 9
	},
	"version": 12,
	"lists": {
		"stage": [
			"Уточнить",
			"L0 Входящие предложения",
			"L1 Идея",
			"L2 Оценка",
			"L3 Решение о запуске",
			"L4 Реализация",
			"L5 Подтверждение эффекта"
		],
		"decision": [
			"Обсудить",
			"В работу",
			"Резерв",
			"Объединить",
			"Закрыть",
			"Сопровождение",
			"История"
		],
		"value_type": [
			"Денежный эффект",
			"Качество ИТ-сервиса",
			"Обязательная работа",
			"Поддерживающая работа",
			"Инициатива бизнеса"
		],
		"effect_role": ["Конечный эффект", "Поддерживающий вклад"],
		"digital_layer": [
			"Ц0 Устойчивый ИТ-контур",
			"Ц1 Автоматика и первичные данные",
			"Ц2 Управление производством",
			"Ц3 Учёт и цифровые процессы",
			"Ц4 Единые данные и интеграции",
			"Ц5 Аналитика и ИИ"
		],
		"it_group": [
			"1С",
			"Автоматика",
			"Инфраструктура",
			"Информационная безопасность",
			"Данные, аналитика и ИИ",
			"Проектный офис",
			"Разработка"
		],
		"legal_required": [
			"Да",
			"Нет",
			"Уточнить"
		]
	}
};
//#endregion
//#region src/model/execution.js
const states = /* @__PURE__ */ new Set([
	"completed",
	"in_progress",
	"planned",
	"paused",
	"cancelled",
	"unknown"
]);
function normalizeExecutionFact(value) {
	if (value === void 0 || value === null) return null;
	if (typeof value !== "object" || Array.isArray(value) || !states.has(value.state) || value.audited !== true || typeof value.scope_complete !== "boolean") throw new Error("Факт исполнения требует проверку статуса и источника");
	const precision = value.actual_finish_precision ?? null, rawDate = value.actual_finish ?? null, date = precision === "month" && typeof rawDate === "string" && /^\d{4}-\d{2}$/.test(rawDate) ? rawDate + "-01" : rawDate;
	if (![
		null,
		"month",
		"day"
	].includes(precision) || date !== null && (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date + "T12:00:00Z")) || (/* @__PURE__ */ new Date(date + "T12:00:00Z")).toISOString().slice(0, 10) !== date) || precision && date === null) throw new Error("Фактическая дата требует проверку точности источника");
	if (value.state === "completed" && !value.scope_complete) throw new Error("Завершение требует подтверждение полного состава работ");
	let end = value.planned_end;
	if (end !== void 0 && end !== null) {
		if (typeof end !== "object" || Array.isArray(end) || ![
			null,
			"month",
			"day"
		].includes(end.precision ?? null)) throw new Error("Плановый срок требует проверку точности источника");
		const raw = end.value ?? null, position = end.precision === "month" && typeof raw === "string" && /^\d{4}-\d{2}$/.test(raw) ? raw + "-01" : raw;
		if (position !== null && (typeof position !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(position) || !Number.isFinite(Date.parse(position + "T12:00:00Z")) || (/* @__PURE__ */ new Date(position + "T12:00:00Z")).toISOString().slice(0, 10) !== position) || end.precision && position === null) throw new Error("Плановый срок требует проверку точности источника");
		end = {
			...end,
			value: raw,
			precision: end.precision ?? null
		};
	}
	return {
		...value,
		actual_finish: date,
		actual_finish_precision: precision,
		...end !== void 0 ? { planned_end: end } : {}
	};
}
//#endregion
//#region src/model/portfolio.js
const isNumber = (v) => typeof v === "number" && Number.isFinite(v);
function dateText(v) {
	if (!v) return "";
	if (isNumber(v)) return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10);
	return String(v).slice(0, 10);
}
function dateTimeText(value) {
	if (value == null || value === "") return "";
	if (isNumber(value)) return new Date(Math.round((value - 25569) * 864e5)).toISOString().slice(0, 19) + "+03:00";
	const text = String(value);
	if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(text) && !/(?:Z|[+-]\d{2}:\d{2})$/.test(text)) return text + "+03:00";
	return text;
}
//#endregion
//#region src/data/native-projector.js
const normal = (value) => String(value || "").toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9]/g, "");
const aliases = {
	title: ["Название", "Инициатива"],
	stage: ["Стадия проекта", "Стадия"],
	initiative_lead: ["Ответственный", "Ответственный за паспорт"],
	curator: ["Куратор"],
	executor: ["Исполнитель"],
	customer: [
		"Заказчик",
		"Заказчик / инициатор",
		"Заказчик / инициатор, ФИО"
	],
	scope: ["Описание проекта и состав работ", "Результат и состав решения"],
	admission: ["Готовность к следующей стадии", "Готовность"],
	next_action: ["Действие", "Ближайшее действие"],
	action_due: ["Срок заполнения / действия", "Срок действия"],
	annual_effect: ["Потенциал операционной прибыли, млн руб / год", "Годовой потенциал до затрат ИТ, млн руб"],
	success: ["Цель и критерий приёмки", "Критерий приёмки"],
	priority_annual_ebitda: ["Прирост операционной прибыли после расходов ИТ, млн руб / год", "Годовой потенциал после затрат ИТ до амортизации, млн руб / год"],
	transition_decision: ["Переход"],
	return_reason: ["Причина"],
	gross_payroll: ["Начисленный фонд оплаты труда, млн руб"],
	resource_cost: ["Стоимость ресурса, млн руб"],
	weekly_plan: ["План недели", "Было запланировано"],
	weekly_fact: ["Сделано за неделю", "Факт недели"],
	next_week_plan: ["План следующей недели", "Следующий план"]
};
const letters = (index) => {
	let n = index, s = "";
	for (; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s;
	return s;
};
function nativeCellValue(cell) {
	const value = cell?.v ?? cell?.effectiveValue;
	if (value && typeof value === "object") return value.errorValue ? null : value.stringValue ?? value.numberValue ?? value.boolValue ?? null;
	return value ?? null;
}
function dateValue(value, type) {
	if (value === null || value === "") return "";
	const found = String(value).match(/^Date\((\d+),(\d+),(\d+)(?:,(\d+),(\d+),(\d+))?\)$/);
	if (found) {
		const [, y, m, d, h = "0", mi = "0", s = "0"] = found;
		const date = [
			y,
			String(Number(m) + 1).padStart(2, "0"),
			d.padStart(2, "0")
		].join("-");
		return type === "datetime" ? date + "T" + [
			h,
			mi,
			s
		].map((v) => v.padStart(2, "0")).join(":") + "+03:00" : date;
	}
	const match = typeof value === "string" && value.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/);
	if (match) {
		const [, d, m, y, h, mi] = match;
		const date = [
			y,
			m.padStart(2, "0"),
			d.padStart(2, "0")
		].join("-");
		return type === "datetime" && h ? date + "T" + h.padStart(2, "0") + ":" + mi + ":00+03:00" : date;
	}
	return type === "datetime" ? dateTimeText(value) : dateText(value);
}
function nativeHeaderMap(headers, firstColumn = 2) {
	const result = {};
	const fields = [...schema_default.columns, ...Object.keys(aliases).filter((key) => !schema_default.columns.some((f) => f.key === key)).map((key) => ({
		key,
		label: key
	}))];
	for (const field of fields) {
		const index = (aliases[field.key] || [field.label]).map((label) => headers.findIndex((h) => normal(h) === normal(label))).find((n) => n >= 0);
		if (index !== void 0) result[field.key] = {
			index,
			column: letters(firstColumn + index),
			type: field.type || "text"
		};
	}
	return result;
}
function passportMetadata(raw) {
	const match = String(raw || "").match(/Паспортные метаданные:\s*(\{[^\n]+\})/);
	if (!match) return {};
	try {
		return JSON.parse(match[1]);
	} catch {
		return {};
	}
}
function nativeSheetFromResponse(response, definition) {
	if (response?.status !== "ok" || !Array.isArray(response.table?.rows)) throw new Error("Google ожидает чтения листа «" + definition.sheetName + "»");
	const first = definition.firstRow ?? 2, rows = response.table.rows, labelMode = definition.headersMode === "labels";
	const headers = labelMode ? response.table.cols.map((col) => String(col.label || "")) : (rows[0]?.c || []).map((cell) => String(nativeCellValue(cell) || ""));
	return {
		...definition,
		headers,
		firstColumn: definition.firstColumn ?? 2,
		rows: (labelMode ? rows : rows.slice(1)).map((row, index) => ({
			row: first + index + (labelMode ? 1 : 1),
			cells: row.c || []
		}))
	};
}
const tableKeys = {
	staff: [
		"employee",
		"it_group",
		"role",
		"curator",
		"assignment_status",
		"assigned_count",
		"in_work_count",
		"historical_count",
		"source"
	],
	plan: [
		"code",
		"result",
		"start",
		"end",
		"owner",
		"predecessor",
		"readiness"
	],
	resources: [
		"code",
		"it_group",
		"total_hours",
		"q1",
		"q2",
		"q3",
		"q4",
		"confirmed_by",
		"confirmed_at",
		"readiness",
		"decision",
		"capacity_status"
	],
	capacity: [
		"it_group",
		"q1",
		"q2",
		"q3",
		"q4",
		"remaining_q1",
		"remaining_q2",
		"remaining_q3",
		"remaining_q4",
		"confirmed_by",
		"confirmed_at"
	],
	actuals: [
		"code",
		"date",
		"actual_cost",
		"forecast_cost",
		"actual_hours",
		"forecast_hours",
		"actual_metric",
		"actual_effect",
		"forecast_finish",
		"source",
		"readiness"
	],
	decisions: [
		"code",
		"type",
		"date",
		"approved_by",
		"document",
		"conditions",
		"readiness"
	]
};
function detailRows(sheet, key) {
	const fields = tableKeys[key], dates = /* @__PURE__ */ new Set([
		"start",
		"end",
		"date",
		"confirmed_at",
		"forecast_finish"
	]);
	return sheet.rows.map((row) => Object.fromEntries([
		["_row", row.row],
		["_source_sheet_id", sheet.sheetId],
		["_source_sheet", sheet.sheetName],
		...fields.map((field, index) => {
			const value = nativeCellValue(row.cells[index]);
			return [field, dates.has(field) ? dateValue(value, "date") : value];
		})
	])).filter((row) => fields.some((field) => row[field] !== null && row[field] !== ""));
}
/** Текущие строки Google определяют состав и ручные роли */
function projectNativeSheets(input, base = {}, receivedAt = (/* @__PURE__ */ new Date()).toISOString()) {
	const sheets = Array.isArray(input) ? input : input.sheets;
	if (!Array.isArray(sheets)) throw new Error("Источник ожидает список текущих листов");
	const passportSheets = sheets.filter((s) => s.sheetId === live_config_default.masterSheetId || s.sheetId === live_config_default.ideasSheetId);
	if (passportSheets.length !== 2) throw new Error("Источник ожидает реестр и лист идей");
	const initiatives = [], omitted = [], issues = [];
	for (const sheet of sheets) for (const row of sheet.rows || []) for (const [index, cell] of (row.cells || []).entries()) {
		const error = cell?.v?.errorValue || cell?.effectiveValue?.errorValue;
		if (error) issues.push({
			sheetId: sheet.sheetId,
			row: row.row,
			column: letters((sheet.firstColumn || 2) + index),
			reason: "Ошибка исходной ячейки: " + (error.type || "FORMULA")
		});
	}
	for (const sheet of passportSheets) {
		const columns = nativeHeaderMap(sheet.headers, sheet.firstColumn || 2);
		if (!columns.title || !columns.code || !columns.stage || !columns.initiative_lead) throw new Error("Заголовки листа «" + sheet.sheetName + "» требуют проверки");
		for (const row of sheet.rows) {
			const title = nativeCellValue(row.cells[columns.title.index]), code = nativeCellValue(row.cells[columns.code.index]);
			if (!String(title ?? "").trim()) {
				if (String(code ?? "").trim()) omitted.push({
					sheetId: sheet.sheetId,
					row: row.row,
					code: String(code),
					reason: "Строка сохраняет код и ожидает название"
				});
				continue;
			}
			const i = {};
			for (const field of schema_default.columns) {
				const col = columns[field.key], value = nativeCellValue(col ? row.cells[col.index] : null);
				i[field.key] = field.type === "date" || field.type === "datetime" ? dateValue(value, field.type) : value;
			}
			for (const field of [
				"curator",
				"executor",
				"transition_decision",
				"return_reason",
				"gross_payroll",
				"resource_cost",
				"weekly_plan",
				"weekly_fact",
				"next_week_plan"
			]) {
				const col = columns[field];
				if (col) i[field] = nativeCellValue(row.cells[col.index]);
			}
			const p = passportMetadata(i.sources);
			let execution = null;
			try {
				execution = normalizeExecutionFact(p.execution_fact);
			} catch {
				issues.push({
					sheetId: sheet.sheetId,
					row: row.row,
					field: "execution_fact",
					reason: "Архивный факт ожидает проверки"
				});
			}
			i.uid = sheet.sheetId + ":" + row.row;
			i.code = String(code ?? "").trim();
			i.title = String(title);
			i._source_sheet_id = sheet.sheetId;
			i._source_sheet = sheet.sheetName;
			i._source_row = row.row;
			i._row = row.row;
			i._source_authoritative = true;
			i.source_current_stage = i.stage;
			i._source_columns = Object.fromEntries(Object.entries(columns).map(([key, c]) => [key, c.column]));
			i._source_display = Object.fromEntries(Object.entries(columns).map(([key, c]) => {
				const cell = row.cells[c.index];
				return [key, cell?.f ?? cell?.formattedValue ?? null];
			}));
			i._source_number_formats = Object.fromEntries(Object.entries(columns).filter(([, c]) => row.cells[c.index]?.numberFormat).map(([key, c]) => [key, row.cells[c.index].numberFormat]));
			i.candidate_employee = i.initiative_lead ?? "";
			i.collection = sheet.sheetId === live_config_default.ideasSheetId ? "ideas" : "projects";
			i.business_stage = String(i.process || "").split(" / ")[0];
			i.additional_business_stages = [];
			i.archived_execution_fact = execution;
			i.execution_fact = execution;
			i.provenance = {
				origin: p.primary ? "primary" : "addition",
				assessment: p.assessment || null,
				legal_obligations: Array.isArray(p.legal_obligations) ? p.legal_obligations : [],
				legal_review: p.legal_review || null,
				calendar_alignment: p.calendar_alignment || null,
				original_title: p.original_title,
				original_code: p.original_code,
				fields: {},
				retired_aliases: p.retired_aliases || p.consolidated_aliases || p.aliases || []
			};
			i.sources = sheet.sheetName + " / строка " + row.row;
			initiatives.push(i);
		}
	}
	if (!initiatives.length) throw new Error("Источник ожидает именованные карточки");
	const counts = /* @__PURE__ */ new Map();
	for (const i of initiatives) counts.set(i.code, (counts.get(i.code) || 0) + 1);
	const codeGroups = [...counts].filter(([code, count]) => code && count > 1).map(([code, count]) => ({
		code,
		count,
		uids: initiatives.filter((i) => i.code === code).map((i) => i.uid)
	}));
	for (const i of initiatives) i._source_code_ambiguous = (counts.get(i.code) || 0) > 1;
	const details = {};
	for (const [key, definition] of Object.entries(live_config_default.actualBlocks || {})) {
		if (!tableKeys[key]) continue;
		const sheet = sheets.find((s) => s.sheetId === definition.sheetId);
		if (sheet) details[key] = detailRows(sheet, key);
	}
	const unlinkedRows = Object.entries(details).flatMap(([key, rows]) => rows.filter((row) => row[tableKeys[key][0]] === null || row[tableKeys[key][0]] === "").map((row) => ({
		key,
		sheetId: row._source_sheet_id,
		row: row._row,
		reason: "Требуется связь строки с инициативой или командой"
	})));
	const staff = details.staff || base.staff || [];
	for (const i of initiatives) {
		const member = staff.find((s) => s.employee === i.initiative_lead);
		i.staff_department = member?.it_group ?? null;
		i.staff_curator = member?.curator ?? null;
		if (!Object.hasOwn(i, "curator")) i.curator = member?.curator ?? null;
	}
	return {
		...base,
		schemaVersion: live_config_default.schemaVersion,
		schema: schema_default,
		sourceMode: "google",
		sourceUrl: `https://docs.google.com/spreadsheets/d/${live_config_default.spreadsheetId}/edit#gid=${live_config_default.masterSheetId}`,
		fileName: "Google Таблицы / Портфель инициатив",
		cacheReady: true,
		dirty: false,
		receivedAt,
		asOf: base.asOf || "",
		initiatives,
		staff,
		parameters: base.parameters || [],
		annualHistory: base.annualHistory || [],
		plan: base.plan || [],
		resources: base.resources || [],
		decisions: base.decisions || [],
		actuals: base.actuals || [],
		capacity: base.capacity || [],
		levers: base.levers || [],
		ledger: base.ledger || [],
		previousSnapshot: base.previousSnapshot || [],
		tracker: base.tracker || [],
		...details,
		director: staff.find((s) => /^(?:Руководитель (?:отдела|департамента) ИТ|Директор)/i.test(String(s.role)))?.employee || base.director || "ИТ-директор",
		sourceIntegrity: {
			mode: "current_rows",
			namedRows: initiatives.length,
			omittedUntitled: omitted,
			duplicateCodes: codeGroups,
			unlinkedRows,
			issues,
			readOnly: true
		},
		provenance: {}
	};
}
//#endregion
//#region src/data/live-sheet.js
const numericPassportFields = /* @__PURE__ */ new Set([
	"net_2027",
	"total_hours",
	"annual_effect",
	"gross_2027",
	"gross_payroll",
	"resource_cost"
]);
const numericDetailColumns = {
	resources: [
		2,
		3,
		4,
		5,
		6
	],
	capacity: [
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8
	],
	actuals: [
		2,
		3,
		4,
		5,
		6,
		7
	],
	staff: [
		5,
		6,
		7
	],
	ledger: [
		9,
		10,
		11,
		12
	],
	tracker: [
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9
	]
};
function parseSheetCsv(text) {
	const field = /(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r\n|[\r\n]|$)/gy;
	const rows = [];
	let row = [];
	text = text.replace(/^\uFEFF/, "");
	while (field.lastIndex < text.length) {
		const match = field.exec(text);
		if (!match) throw new Error("Google Таблицы вернули неполную строку");
		const [, quoted, unquoted, delimiter] = match;
		row.push(quoted === void 0 ? unquoted : quoted.replace(/""/g, "\""));
		if (delimiter !== ",") {
			rows.push(row);
			row = [];
		}
	}
	if (row.length) rows.push([...row, ""]);
	if (!rows[0]?.some(Boolean) || rows.some((values) => values.length !== rows[0].length)) throw new Error("Структура выгрузки Google Таблиц требует проверки");
	return rows;
}
function numericCell(value) {
	const compact = value.replace(/[\s\u2212]/g, (character) => character === "−" ? "-" : "").replace(",", ".");
	if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?%?$/i.test(compact)) return value;
	const result = Number(compact.replace(/%$/, "")) / (compact.endsWith("%") ? 100 : 1);
	return Number.isFinite(result) ? result : value;
}
function dateCell(value) {
	return value.trim().replace(/^(\d{1,2}\.\d{1,2}\.)((?:19|20)?\d{2})(?=\s|$)/, (_match, date, year) => date + (year.length === 2 ? "20" + year : year)).replace(/(\d{1,2}:\d{2}):\d{2}$/, "$1");
}
function sheetCell(value, type) {
	if (/^#(?:REF!|VALUE!|DIV\/0!|NAME\?|NUM!|NULL!|N\/A|ERROR!)$/.test(value)) return { v: { errorValue: { type: value } } };
	if ((type === "number" || type === "integer") && value) return { v: numericCell(value) };
	if ((type === "date" || type === "datetime") && value) return { v: dateCell(value) };
	return { v: value || null };
}
function columnNumber(id) {
	return [...id].reduce((value, letter) => value * 26 + letter.charCodeAt(0) - 64, 0);
}
function cardKey(code, title) {
	return code && title ? JSON.stringify([code, title]) : "";
}
function withPreciseCells(left, right, precise, definition) {
	const split = columnNumber(definition.archiveColumn) - definition.firstColumn;
	const width = columnNumber(definition.range.split(":")[1]) - definition.firstColumn + 1;
	if (left[0].length !== split || right[0].length !== width - split - 1 || right.length > left.length) throw new Error("Структура листа «" + definition.sheetName + "» требует проверки");
	if (precise?.status !== "ok" || !Array.isArray(precise.table?.rows) || !Array.isArray(precise.table?.cols)) throw new Error("Требуется чтение точных значений листа «" + definition.sheetName + "»");
	const values = /* @__PURE__ */ new Map();
	for (const { c } of precise.table.rows) {
		const key = cardKey(c?.[0]?.v, c?.[1]?.v);
		if (key) values.set(key, values.has(key) ? null : c);
	}
	const indexes = precise.table.cols.slice(2).map((column) => columnNumber(column.id) - definition.firstColumn);
	const headers = [
		...left[0],
		"",
		...right[0]
	];
	const columns = nativeHeaderMap(headers, definition.firstColumn);
	const types = new Map(Object.entries(columns).map(([key, { index, type }]) => [index, numericPassportFields.has(key) ? "number" : type]));
	const emptyRight = Array(right[0].length).fill("");
	const rows = left.slice(1).map((raw, index) => {
		const cells = [
			...raw,
			"",
			...right[index + 1] || emptyRight
		].map((value, i) => sheetCell(value, types.get(i)));
		const accurate = values.get(cardKey(raw[0], raw[1]));
		if (accurate) for (const [i, column] of indexes.entries()) {
			const cell = accurate[i + 2];
			if (!cells[column]?.v && cells[column]?.v !== 0) continue;
			if (cell?.v === null || cell?.v === void 0) continue;
			cells[column] = { v: cell.v };
			if (typeof cell.v === "string" && cell.v.startsWith("Date(") && typeof cell.f === "string") cells[column].numberFormat = { pattern: /\d{1,2}\s+[а-яё]+\s+\d{4}/i.test(cell.f) || /\d{1,2}\.\d{1,2}\.\d{2}/.test(cell.f) ? "dd.mm.yyyy" : "mmmm yyyy" };
		}
		return {
			row: definition.firstRow + index + 1,
			cells
		};
	});
	return {
		...definition,
		headers,
		rows
	};
}
function detailSheet([headers, ...records], definition) {
	const width = columnNumber(definition.range.split(":")[1]) - definition.firstColumn + 1;
	if (headers.length !== width) throw new Error("Структура листа «" + definition.sheetName + "» требует проверки");
	const dates = {
		plan: [2, 3],
		resources: [8],
		decisions: [2],
		actuals: [1, 8],
		capacity: [10]
	}[definition.key] || [];
	return {
		...definition,
		headers,
		rows: records.flatMap((values, index) => values.some(Boolean) ? [{
			row: definition.firstRow + index + 1,
			cells: values.map((value, i) => sheetCell(value, dates.includes(i) ? "date" : numericDetailColumns[definition.key]?.includes(i) ? "number" : null))
		}] : [])
	};
}
async function fetchCsv(definition, range, signal) {
	const url = new URL("https://docs.google.com/spreadsheets/d/" + live_config_default.spreadsheetId + "/export");
	url.search = new URLSearchParams({
		format: "csv",
		gid: definition.sheetId,
		range
	});
	const response = await fetch(url, {
		credentials: "omit",
		signal,
		cache: "no-store",
		referrerPolicy: "no-referrer"
	});
	if (!response.ok || !response.headers.get("content-type")?.includes("text/csv")) throw new Error("Требуется чтение листа «" + definition.sheetName + "»");
	return parseSheetCsv(await response.text());
}
async function fetchPrecise(definition, signal) {
	const url = new URL("https://docs.google.com/spreadsheets/d/" + live_config_default.spreadsheetId + "/gviz/tq");
	url.search = new URLSearchParams({
		gid: definition.sheetId,
		range: definition.range,
		headers: "1",
		tq: definition.exactColumns ? "select B,C," + definition.exactColumns.join(",") : "select *",
		tqx: "out:json;reqId:1;responseHandler:__pmoReactFeed"
	});
	const response = await fetch(url, {
		credentials: "omit",
		signal,
		cache: "no-store",
		referrerPolicy: "no-referrer"
	});
	const wrapped = response.ok && (await response.text()).match(/^\/\*O_o\*\/\s*__pmoReactFeed\(([\s\S]*)\);\s*$/);
	if (!wrapped) throw new Error("Требуется чтение точных значений Google Таблиц");
	return JSON.parse(wrapped[1]);
}
async function readLiveSheet(definition, signal) {
	if (definition.key === "capacity") return nativeSheetFromResponse(await fetchPrecise(definition, signal), definition);
	if (!definition.archiveColumn) return detailSheet(await fetchCsv(definition, definition.range, signal), definition);
	const split = columnNumber(definition.archiveColumn);
	const adjacent = (index) => String.fromCharCode(64 + Math.floor((index - 1) / 26), 65 + (index - 1) % 26);
	const [left, right, precise] = await Promise.all([
		fetchCsv(definition, "B2:" + adjacent(split - 1), signal),
		fetchCsv(definition, adjacent(split + 1) + "2:" + definition.range.split(":")[1], signal),
		fetchPrecise(definition, signal)
	]);
	return withPreciseCells(left, right, precise, definition);
}
//#endregion
//#region src/data/live-projector.js
const detailColumns = {
	plan: "H",
	resources: "M",
	decisions: "H",
	actuals: "L",
	capacity: "L",
	staff: "J",
	ledger: "N",
	tracker: "M"
};
const passportColumns = {
	initiatives: {
		archiveColumn: "AY",
		exactColumns: [
			"BG",
			"BH",
			"BI",
			"BJ",
			"T",
			"U",
			"AF",
			"AM",
			"BA",
			"BB",
			"BC",
			"BD",
			"BE",
			"BV",
			"BW"
		]
	},
	ideas: {
		archiveColumn: "AW",
		exactColumns: [
			"BE",
			"BF",
			"BG",
			"BH",
			"R",
			"S",
			"AD",
			"AK",
			"AY",
			"AZ",
			"BA",
			"BB",
			"BC",
			"BT",
			"BU"
		]
	}
};
const livePortfolioSheets = [
	["initiatives", "BW"],
	["ideas", "BU"],
	...Object.entries(detailColumns)
].map(([key, lastColumn]) => {
	const { sheetId, sheetName } = live_config_default.actualBlocks[key];
	return {
		key,
		sheetId,
		sheetName,
		firstRow: 2,
		firstColumn: 2,
		headersMode: "labels",
		range: `B2:${lastColumn}`,
		...passportColumns[key]
	};
});
const ledgerFields = [
	"code",
	"title",
	"it_group",
	"lead",
	"stage",
	"decision",
	"effect_group",
	"effect_role",
	"confirmation",
	"annual_potential",
	"ebitda_2027",
	"cash_2027",
	"hours"
];
const trackerFields = [
	"stage",
	"count",
	"count_delta",
	"confirmed_count",
	"annual_potential",
	"ebitda_2027",
	"ebitda_delta",
	"cash_2027",
	"hours",
	"hours_estimates",
	"action",
	"codes"
];
const liveFields = [
	"initiatives",
	...Object.keys(detailColumns),
	"director"
];
const moscowDate$1 = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Moscow" });
const normalized = (value) => String(value ?? "").normalize("NFC").replace(/\s+/g, " ").trim().toLocaleLowerCase("ru");
const codeOf = (item) => normalized(item.code);
const titleOf = (item) => normalized(item.title);
const cardTitle = (item) => `${item._source_sheet_id}:${titleOf(item)}`;
const codeAndTitle = (item) => codeOf(item) && JSON.stringify([codeOf(item), titleOf(item)]);
function uniqueIndex(items, key) {
	const index = /* @__PURE__ */ new Map();
	for (const item of items) {
		const value = key(item);
		if (value) index.set(value, index.has(value) ? null : item);
	}
	return index;
}
function titleHash(value) {
	let hash = 2166136261;
	for (const char of value) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
	return (hash >>> 0).toString(36);
}
function keepCardLinks(data, base, previous) {
	const cards = data.initiatives;
	const oldCards = previous.initiatives;
	const retired = /* @__PURE__ */ new Set([...base.sourceIntegrity?.removedCardUids || [], ...previous.sourceIntegrity?.removedCardUids || []]);
	const reserved = /* @__PURE__ */ new Set([
		...retired,
		...base.initiatives.map((item) => item.uid),
		...oldCards.map((item) => item.uid)
	]);
	const matched = /* @__PURE__ */ new Map();
	const used = /* @__PURE__ */ new Set();
	const match = (key, allowed = () => true) => {
		const oldIndex = uniqueIndex(oldCards, key);
		for (const [value, card] of uniqueIndex(cards, key)) {
			const old = oldIndex.get(value);
			if (card && old && !matched.has(card) && !used.has(old.uid) && !retired.has(old.uid) && allowed(card, old)) {
				matched.set(card, old.uid);
				used.add(old.uid);
			}
		}
	};
	match((card) => JSON.stringify([
		card._source_sheet_id,
		codeOf(card),
		titleOf(card)
	]));
	match(codeAndTitle);
	match(codeOf);
	match(cardTitle, (card, old) => !codeOf(card) || !codeOf(old));
	const distinctCodes = uniqueIndex(cards, codeOf);
	for (const card of cards) {
		const uid = matched.get(card);
		if (uid) {
			card.uid = uid;
			continue;
		}
		const code = codeOf(card);
		const prefix = `live:${code && distinctCodes.get(code) ? code : `${card._source_sheet_id}:${titleHash(JSON.stringify([code, titleOf(card)]))}`}`;
		let next = prefix;
		for (let suffix = 2; reserved.has(next) || used.has(next); suffix++) next = `${prefix}:${suffix}`;
		card.uid = next;
		used.add(next);
	}
	for (const item of oldCards) if (!used.has(item.uid)) retired.add(item.uid);
	data.sourceIntegrity.removedCardUids = [...retired];
	for (const group of data.sourceIntegrity.duplicateCodes) group.uids = cards.filter((item) => item.code === group.code).map((item) => item.uid);
}
function reportRows(sheet, fields) {
	return sheet.rows.map(({ row, cells }) => Object.fromEntries([["_row", row], ...fields.map((key, index) => [key, nativeCellValue(cells[index])])]));
}
function formatPrecision(card, field) {
	const pattern = card._source_number_formats?.[field]?.pattern;
	return pattern ? /d|д/iu.test(pattern) ? "day" : "month" : null;
}
function retainPublishedHistory(cards, base) {
	const published = new Map(base.initiatives.map((card) => [card.uid, card]));
	for (const card of cards) {
		if (card._source_columns.sources) continue;
		const reference = livePortfolioSheets.find((sheet) => sheet.sheetId === card._source_sheet_id)?.archiveColumn;
		if (reference) card._source_columns.sources = reference;
		const old = published.get(card.uid);
		if (old) {
			card.provenance = old.provenance;
			card.execution_fact = old.execution_fact;
			card.archived_execution_fact = old.archived_execution_fact;
		}
	}
}
function applyCurrentDeadlinePrecision(cards) {
	for (const card of cards) {
		const precision = card.due_l4 && formatPrecision(card, "due_l4");
		const alignment = card.provenance?.calendar_alignment;
		if (precision && precision !== (alignment?.source_deadline_precision || "day")) card.provenance = {
			...card.provenance,
			calendar_alignment: {
				...alignment,
				source_deadline_precision: precision,
				source_deadline_technical_date: card.due_l4
			}
		};
	}
}
const email = /[A-Z0-9.!#$%&'*+/=?^_{|}~-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
function removeEmail(value) {
	if (typeof value === "string") {
		const scrubbed = value.replace(email, "");
		if (scrubbed === value) return value;
		return scrubbed.replace(/<\s*>|\(\s*\)|\[\s*\]/g, "").replace(/\s*[,/;]\s*$/, "").trim();
	}
	if (Array.isArray(value)) return value.map(removeEmail);
	if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, removeEmail(entry)]));
	return value;
}
const presentationKeys = /* @__PURE__ */ new Set(["_source_display", "_source_number_formats"]);
const comparedFields = [...liveFields, "sourceIntegrity"];
const deadlineFields = [
	"due_l1",
	"due_l2",
	"due_l3",
	"due_l4",
	"due_l5"
];
function effectiveData(data) {
	const precisions = data.initiatives.map((card) => deadlineFields.map((field) => card[field] ? formatPrecision(card, field) || field === "due_l4" && card.provenance?.calendar_alignment?.source_deadline_precision || "day" : null));
	return JSON.stringify([...comparedFields.map((field) => data[field]), precisions], (key, value) => {
		if (presentationKeys.has(key)) return void 0;
		if (key === "_source_columns") return Object.fromEntries(Object.keys(value).sort().map((field) => [field, value[field]]));
		return value;
	});
}
function projectLivePortfolio(input, base, previous = base, receivedAt = (/* @__PURE__ */ new Date()).toISOString()) {
	const sheets = Array.isArray(input) ? input : input?.sheets;
	if (!Array.isArray(sheets)) throw new Error("Требуется чтение Google Таблиц");
	const bySheet = new Map(sheets?.map((sheet) => [sheet.sheetId, sheet]));
	for (const definition of livePortfolioSheets) {
		const sheet = bySheet.get(definition.sheetId);
		if (!Array.isArray(sheet?.rows) || !Array.isArray(sheet.headers) || !sheet.headers.some(Boolean)) throw new Error(`Требуется чтение листа «${definition.sheetName}»`);
	}
	const data = projectNativeSheets(livePortfolioSheets.map(({ sheetId }) => bySheet.get(sheetId)), base, receivedAt);
	if (data.sourceIntegrity.issues.length) throw new Error("Требуется проверка данных Google Таблиц");
	for (const card of data.initiatives) delete card._source_display.sources;
	for (const key of [
		"initiatives",
		"staff",
		"plan",
		"resources",
		"decisions",
		"actuals",
		"capacity",
		"sourceIntegrity"
	]) data[key] = removeEmail(data[key]);
	data.director = removeEmail(data.director);
	keepCardLinks(data, base, previous);
	retainPublishedHistory(data.initiatives, base);
	applyCurrentDeadlinePrecision(data.initiatives);
	const currentCards = uniqueIndex(data.initiatives, codeAndTitle);
	data.ledger = removeEmail(reportRows(bySheet.get(live_config_default.actualBlocks.ledger.sheetId), ledgerFields)).flatMap((row) => {
		const project = currentCards.get(codeAndTitle(row));
		return project ? [{
			...row,
			project_uid: project.uid
		}] : [];
	});
	data.tracker = removeEmail(reportRows(bySheet.get(live_config_default.actualBlocks.tracker.sheetId), trackerFields).filter((row) => row.stage));
	if (effectiveData(data) === effectiveData(previous)) return {
		data: previous,
		changed: false
	};
	const date = moscowDate$1.format(new Date(receivedAt));
	return {
		data: {
			...data,
			sourceFrozen: false,
			asOf: date,
			acceptedAt: "",
			acceptedSource: ""
		},
		changed: true
	};
}
//#endregion
//#region scripts/capture-history.mjs
const fields = [
	"uid",
	"code",
	"title",
	"_source_sheet_id",
	"_source_authoritative",
	"stage",
	"decision",
	"initiative_lead",
	"curator",
	"it_group",
	"resource_cost",
	"annual_effect",
	"value_type",
	"effect_group",
	"effect_role",
	"gross_payroll",
	"one_off_2027",
	"run_2027",
	"approved_budget",
	"total_hours",
	"due_l1",
	"due_l2",
	"due_l3",
	"due_l4",
	"due_l5"
];
const dateFields = fields.filter((field) => field.startsWith("due_l"));
const moscowDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Moscow" });
const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));
const fileNamePattern = /^snapshot-\d{4}-\d{2}-\d{2}-[a-f0-9]{16}\.json$/;
function compactSnapshot(data, capturedAt) {
	const initiatives = data.initiatives.map((card) => {
		const row = Object.fromEntries(fields.map((field) => [field, card[field] ?? null]));
		const formats = {};
		for (const field of dateFields) {
			if (!row[field]) continue;
			const source = card._source_number_formats?.[field]?.pattern;
			const precision = source ? /d|д/iu.test(source) ? "day" : "month" : field === "due_l4" && card.provenance?.calendar_alignment?.source_deadline_precision === "month" ? "month" : "day";
			formats[field] = { pattern: precision === "day" ? "dd.mm.yyyy" : "mmmm yyyy" };
			if (field === "due_l4") row.deadline_precision = precision;
		}
		row._source_number_formats = formats;
		return row;
	}).sort((left, right) => left.uid < right.uid ? -1 : left.uid > right.uid ? 1 : 0);
	if (!initiatives.length || new Set(initiatives.map((item) => item.uid)).size !== initiatives.length || initiatives.some((item) => !item.uid || !item.title) || !data.snapshotMethod) throw new Error("Требуется полный состав карточек и метод расчёта");
	if (/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(JSON.stringify(initiatives))) throw new Error("Проверьте публичные поля среза");
	const asOf = moscowDate.format(new Date(capturedAt));
	const removedCardUids = [...new Set(data.sourceIntegrity?.removedCardUids || [])].sort();
	return {
		asOf,
		capturedAt,
		kind: "snapshot",
		confirmed: true,
		method: data.snapshotMethod,
		initiatives,
		sourceIntegrity: { removedCardUids }
	};
}
async function readIndex(directory) {
	try {
		const index = await readJson(path.join(directory, "index.json"));
		if (index.version !== 1 || !Array.isArray(index.snapshots) || index.snapshots.some((entry) => !fileNamePattern.test(entry.path))) throw new Error("Проверьте каталог срезов");
		return index;
	} catch (error) {
		if (error.code !== "ENOENT") throw error;
		return {
			version: 1,
			checkedAt: null,
			snapshots: []
		};
	}
}
async function recordSnapshot(directory, snapshot) {
	await mkdir(directory, { recursive: true });
	const index = await readIndex(directory);
	if (index.checkedAt && snapshot.capturedAt < index.checkedAt) throw new Error("Дата наблюдения предшествует последней проверке");
	const digest = createHash("sha256").update(JSON.stringify([
		snapshot.method,
		snapshot.initiatives,
		snapshot.sourceIntegrity.removedCardUids
	])).digest("hex");
	if (index.snapshots.at(-1)?.digest !== digest) {
		const file = "snapshot-" + snapshot.asOf + "-" + digest.slice(0, 16) + ".json";
		const unique = index.snapshots.some((entry) => entry.path === file) ? "snapshot-" + snapshot.asOf + "-" + createHash("sha256").update(digest + snapshot.capturedAt).digest("hex").slice(0, 16) + ".json" : file;
		await writeFile(path.join(directory, unique), JSON.stringify(snapshot) + "\n");
		index.snapshots.push({
			asOf: snapshot.asOf,
			capturedAt: snapshot.capturedAt,
			path: unique,
			count: snapshot.initiatives.length,
			digest
		});
	}
	index.checkedAt = snapshot.capturedAt;
	await writeFile(path.join(directory, "index.next"), JSON.stringify(index) + "\n");
	await rename(path.join(directory, "index.next"), path.join(directory, "index.json"));
	return index;
}
async function main([operation, directory, ...sources]) {
	if (!directory || !sources.length) throw new Error("Укажите каталог истории и путь к принятому срезу");
	if (operation === "seed") {
		for (const source of sources) {
			const data = await readJson(source);
			await recordSnapshot(directory, compactSnapshot(data, new Date(data.receivedAt).toISOString()));
		}
		return;
	}
	if (operation !== "read" || sources.length !== 1) throw new Error("Ожидается один принятый срез");
	const base = await readJson(sources[0]);
	const last = (await readIndex(directory)).snapshots.at(-1);
	const previous = last ? await readJson(path.join(directory, last.path)) : base;
	const signal = AbortSignal.timeout(9e4);
	const sheets = await Promise.all(livePortfolioSheets.map((definition) => readLiveSheet(definition, signal)));
	const observedAt = (/* @__PURE__ */ new Date()).toISOString();
	const { data } = projectLivePortfolio(sheets, base, previous, observedAt);
	const result = await recordSnapshot(directory, compactSnapshot(data, observedAt));
	console.log("Карточек: %d. Срезов: %d. Проверено: %s", data.initiatives.length, result.snapshots.length, result.checkedAt);
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) await main(process.argv.slice(2));
//#endregion
export { compactSnapshot, recordSnapshot };
