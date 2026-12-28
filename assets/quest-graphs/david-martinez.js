window.fieldNotesQuestGraphs ??= {};
window.fieldNotesQuestGraphs["david-martinez"] = {
  "schemaVersion": 1,
  "root": "mod/quest/phases/pride_david_quest.questphase",
  "graphs": [
    {
      "id": "mod/quest/phases/pride_david_quest.questphase",
      "label": "Pride David Quest",
      "resource": "mod/quest/phases/pride_david_quest.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:1",
          "id": 1,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -5739.46875,
          "y": -19.499999999999773,
          "inputs": [
            {
              "id": "2",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "3",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "socketName": "In1"
          }
        },
        {
          "key": "Quest:1:WolvenKit.RED4.Types.questJournalNodeDefinition:3",
          "id": 3,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride David Martinez Quest",
          "category": "journal",
          "x": -4709.71875,
          "y": -119.99999999999977,
          "inputs": [
            {
              "id": "7",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "8",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "11",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "12",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "13",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "14",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuest",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:2:WolvenKit.RED4.Types.questJournalNodeDefinition:4",
          "id": 4,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 1",
          "category": "journal",
          "x": -3811.34375,
          "y": -119.99999999999989,
          "inputs": [
            {
              "id": "20",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "21",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "28",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "29",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "30",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "31",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_1"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "id": 0,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #0",
          "category": "condition",
          "x": -1976.09375,
          "y": -566.5,
          "inputs": [
            {
              "id": "43",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "44",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "55",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questInventory_ConditionType",
                "comparisonType": "Equal",
                "isPlayer": 1,
                "itemID": "137095707120",
                "itemTag": "None",
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "0",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "quantity": 1
              }
            }
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:5",
          "id": 5,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #5",
          "category": "condition",
          "x": -1936.09375,
          "y": -34.5,
          "inputs": [
            {
              "id": "63",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "48",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "64",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questInventory_ConditionType",
                "comparisonType": "Equal",
                "isPlayer": 1,
                "itemID": "143609454138",
                "itemTag": "None",
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "0",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "quantity": 1
              }
            }
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:6",
          "id": 6,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #6",
          "category": "condition",
          "x": -1983.59375,
          "y": 146.5,
          "inputs": [
            {
              "id": "70",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "50",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "71",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questInventory_ConditionType",
                "comparisonType": "Equal",
                "isPlayer": 1,
                "itemID": "141857807246",
                "itemTag": "None",
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "0",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "quantity": 1
              }
            }
          }
        },
        {
          "key": "Quest:6:WolvenKit.RED4.Types.questJournalNodeDefinition:8",
          "id": 8,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride David Martinez Quest",
          "category": "journal",
          "x": -491.84375,
          "y": -120.0,
          "inputs": [
            {
              "id": "77",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "78",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "79",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "80",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "81",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "84",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuest",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:7:WolvenKit.RED4.Types.questOutputNodeDefinition:9",
          "id": 9,
          "type": "questOutputNodeDefinition",
          "label": "Output #9",
          "category": "other",
          "x": 5527.46875,
          "y": -110.00000000000045,
          "inputs": [
            {
              "id": "90",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "91",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [],
          "properties": {
            "socketName": "None",
            "type": "Terminating"
          }
        },
        {
          "key": "Quest:8:WolvenKit.RED4.Types.questJournalNodeDefinition:13",
          "id": 13,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 1",
          "category": "journal",
          "x": -1191.21875,
          "y": -120.0,
          "inputs": [
            {
              "id": "95",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "96",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "97",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "98",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "66",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "99",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_1"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:9:WolvenKit.RED4.Types.questJournalNodeDefinition:14",
          "id": 14,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride David Martinez Quest Description",
          "category": "journal",
          "x": -4359.03125,
          "y": -119.99999999999977,
          "inputs": [
            {
              "id": "105",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "16",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "106",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "107",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "108",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "23",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestDescription",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/pride_david_martinez_quest_description"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:10:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:15",
          "id": 15,
          "type": "questLogicalAndNodeDefinition",
          "label": "Logical And #15",
          "category": "other",
          "x": -732.53125,
          "y": -46.5,
          "inputs": [
            {
              "id": "112",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "113",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "101",
              "name": "In2",
              "kind": "Input"
            },
            {
              "id": "116",
              "name": "In3",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "83",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 2,
            "outputSocketCount": 1
          }
        },
        {
          "key": "Quest:11:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "id": 18,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 2",
          "category": "journal",
          "x": -2893.96875,
          "y": -300.9999999999999,
          "inputs": [
            {
              "id": "120",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "121",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "124",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "125",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "126",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "35",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_2"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:12:WolvenKit.RED4.Types.questJournalNodeDefinition:19",
          "id": 19,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 3",
          "category": "journal",
          "x": -2893.96875,
          "y": 61.000000000000114,
          "inputs": [
            {
              "id": "130",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "131",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "134",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "135",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "136",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "37",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_3"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:13:WolvenKit.RED4.Types.questJournalNodeDefinition:24",
          "id": 24,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 2",
          "category": "journal",
          "x": -1649.90625,
          "y": -301.0,
          "inputs": [
            {
              "id": "140",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "141",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "142",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "143",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "57",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "144",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_2"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:14:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "id": 25,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 3",
          "category": "journal",
          "x": -1649.90625,
          "y": 61.0,
          "inputs": [
            {
              "id": "150",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "151",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "152",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "153",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "73",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "154",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_3"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:15:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:29",
          "id": 29,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #29",
          "category": "condition",
          "x": -141.15625,
          "y": -34.500000000000114,
          "inputs": [
            {
              "id": "162",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "86",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "163",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "Greater",
                "factName": "mq049_jacket_looted",
                "value": 0
              }
            }
          }
        },
        {
          "key": "Quest:16:WolvenKit.RED4.Types.questJournalNodeDefinition:30",
          "id": 30,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride David Martinez Quest Final",
          "category": "journal",
          "x": 1421.59375,
          "y": -120.00000000000011,
          "inputs": [
            {
              "id": "167",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "168",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "171",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "172",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "173",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "174",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuest",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest_final"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:17:WolvenKit.RED4.Types.questJournalNodeDefinition:31",
          "id": 31,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride David Martinez Quest Final Description",
          "category": "journal",
          "x": 1797.28125,
          "y": -120.00000000000023,
          "inputs": [
            {
              "id": "180",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "176",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "181",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "182",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "183",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "184",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestDescription",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest_final/pride_david_martinez_quest_final_description"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:18:WolvenKit.RED4.Types.questJournalNodeDefinition:32",
          "id": 32,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 4",
          "category": "journal",
          "x": 2394.96875,
          "y": -120.00000000000023,
          "inputs": [
            {
              "id": "190",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "186",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "191",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "192",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "193",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "194",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest_final/phase_01/objective_4"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:19:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:33",
          "id": 33,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #33",
          "category": "condition",
          "x": 3658.03125,
          "y": -155.00000000000034,
          "inputs": [
            {
              "id": "211",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "212",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "219",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questLogicalCondition",
              "conditions": [
                {
                  "kind": "questObjectCondition",
                  "type": {
                    "kind": "questInventory_ConditionType",
                    "comparisonType": "Equal",
                    "isPlayer": 1,
                    "itemID": "154570871771",
                    "itemTag": "None",
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    },
                    "quantity": 1
                  }
                },
                {
                  "kind": "questObjectCondition",
                  "type": {
                    "kind": "questInventory_ConditionType",
                    "comparisonType": "Equal",
                    "isPlayer": 1,
                    "itemID": "160746618796",
                    "itemTag": "None",
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    },
                    "quantity": 1
                  }
                },
                {
                  "kind": "questObjectCondition",
                  "type": {
                    "kind": "questInventory_ConditionType",
                    "comparisonType": "Equal",
                    "isPlayer": 1,
                    "itemID": "144003495155",
                    "itemTag": "None",
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    },
                    "quantity": 1
                  }
                },
                {
                  "kind": "questObjectCondition",
                  "type": {
                    "kind": "questInventory_ConditionType",
                    "comparisonType": "Equal",
                    "isPlayer": 1,
                    "itemID": "142123547709",
                    "itemTag": "None",
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    },
                    "quantity": 1
                  }
                },
                {
                  "kind": "questObjectCondition",
                  "type": {
                    "kind": "questInventory_ConditionType",
                    "comparisonType": "Equal",
                    "isPlayer": 1,
                    "itemID": "167407934829",
                    "itemTag": "None",
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    },
                    "quantity": 1
                  }
                }
              ],
              "operation": "OR"
            }
          }
        },
        {
          "key": "Quest:20:WolvenKit.RED4.Types.questJournalNodeDefinition:34",
          "id": 34,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 4",
          "category": "journal",
          "x": 4668.09375,
          "y": -203.00000000000034,
          "inputs": [
            {
              "id": "223",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "224",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "225",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "226",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "227",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "230",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest_final/phase_01/objective_4"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:21:WolvenKit.RED4.Types.questJournalNodeDefinition:35",
          "id": 35,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride David Martinez Quest Final",
          "category": "journal",
          "x": 5151.78125,
          "y": -203.00000000000034,
          "inputs": [
            {
              "id": "236",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "237",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "238",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "239",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "232",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "93",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuest",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest_final"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:36",
          "id": 36,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #36",
          "category": "condition",
          "x": 97.53125,
          "y": -34.500000000000114,
          "inputs": [
            {
              "id": "245",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "165",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "246",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questTimeCondition",
              "type": {
                "kind": "questRealtimeDelay_ConditionType",
                "hours": 0,
                "miliseconds": 0,
                "minutes": 0,
                "seconds": 10
              }
            }
          }
        },
        {
          "key": "Quest:23:WolvenKit.RED4.Types.questJournalNodeDefinition:37",
          "id": 37,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride Quest Message Falco To V",
          "category": "journal",
          "x": 336.21875,
          "y": -105.00000000000011,
          "inputs": [
            {
              "id": "250",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "248",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "251",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "252",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "253",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "254",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalEntry_NodeType",
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/falco/pride_falco_phone_message/pride_quest_message_falco_to_V"
              },
              "sendNotification": 1
            }
          }
        },
        {
          "key": "Quest:24:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:38",
          "id": 38,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #38",
          "category": "condition",
          "x": 830.90625,
          "y": -34.500000000000114,
          "inputs": [
            {
              "id": "263",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "256",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "170",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryVisited_ConditionType",
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneMessage",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/falco/pride_falco_phone_message/pride_quest_message_falco_to_V"
                },
                "visited": 1
              }
            }
          }
        },
        {
          "key": "Quest:25:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:39",
          "id": 39,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #39",
          "category": "world",
          "x": -5506.78125,
          "y": -79.49999999999977,
          "inputs": [
            {
              "id": "265",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "5",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "266",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questTogglePrefabVariant_NodeType",
              "params": [
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_locations_variant",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "pride_overture_sandy",
                      "show": 0
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_locations_variant",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "pride_yukimura_failsafe",
                      "show": 0
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_locations_variant",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "pride_satara_dynamo",
                      "show": 0
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_falco_safehouse_quest",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "pride_david_falco_shards_and_decor",
                      "show": 0
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:41",
          "id": 41,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #41",
          "category": "world",
          "x": -2358.78125,
          "y": -79.49999999999989,
          "inputs": [
            {
              "id": "271",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "33",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "46",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questTogglePrefabVariant_NodeType",
              "params": [
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_locations_variant",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "pride_overture_sandy",
                      "show": 1
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_locations_variant",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "pride_yukimura_failsafe",
                      "show": 1
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_locations_variant",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "pride_satara_dynamo",
                      "show": 1
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:27:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:44",
          "id": 44,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #44",
          "category": "condition",
          "x": -5208.09375,
          "y": -49.49999999999977,
          "inputs": [
            {
              "id": "279",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "268",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "280",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questLogicalCondition",
              "conditions": [
                {
                  "kind": "questFactsDBCondition",
                  "type": {
                    "kind": "questVarComparison_ConditionType",
                    "comparisonType": "Greater",
                    "factName": "mq049_started",
                    "value": 0
                  }
                },
                {
                  "kind": "questFactsDBCondition",
                  "type": {
                    "kind": "questVarComparison_ConditionType",
                    "comparisonType": "Greater",
                    "factName": "mq049_finished",
                    "value": 0
                  }
                }
              ],
              "operation": "OR"
            }
          }
        },
        {
          "key": "Quest:28:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:47",
          "id": 47,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #47",
          "category": "world",
          "x": 2878.65625,
          "y": -57.00000000000023,
          "inputs": [
            {
              "id": "284",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "196",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "214",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questTogglePrefabVariant_NodeType",
              "params": [
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_falco_safehouse_quest",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "pride_david_falco_shards_and_decor",
                      "show": 1
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:29:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:48",
          "id": 48,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #48",
          "category": "condition",
          "x": -4948.40625,
          "y": -34.49999999999977,
          "inputs": [
            {
              "id": "289",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "282",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "10",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questTimeCondition",
              "type": {
                "kind": "questRealtimeDelay_ConditionType",
                "hours": 0,
                "miliseconds": 0,
                "minutes": 0,
                "seconds": 3
              }
            }
          }
        },
        {
          "key": "Quest:30:WolvenKit.RED4.Types.questPhaseNodeDefinition:51",
          "id": 51,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #51",
          "category": "phase",
          "x": 3756.03125,
          "y": 99.49999999999966,
          "inputs": [
            {
              "id": "329",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "335",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "332",
              "name": "Out1",
              "kind": "Output"
            },
            {
              "id": "218",
              "name": "Loop",
              "kind": "Output"
            }
          ],
          "properties": {
            "phaseInstancePrefabs": [],
            "phaseResource": {
              "DepotPath": "0",
              "Flags": "Soft"
            },
            "saveLock": 0,
            "unfreezingTriggerNodeRef": "0"
          },
          "child": "mod/quest/phases/pride_david_quest.questphase.51"
        },
        {
          "key": "Quest:31:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:52",
          "id": 52,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #52",
          "category": "condition",
          "x": 3233.34375,
          "y": 61.49999999999977,
          "inputs": [
            {
              "id": "338",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "216",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "331",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questTriggerCondition",
              "activatorRef": {
                "kind": "gameEntityReference",
                "dynamicEntityUniqueName": "None",
                "names": [],
                "reference": "0",
                "sceneActorContextName": "None",
                "slotName": "None",
                "type": "EntityRef"
              },
              "isPlayerActivator": 1,
              "triggerAreaRef": "#pride_falco_bd_trigger_area_trigger_area_-_default",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:32:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:57",
          "id": 57,
          "type": "questLogicalAndNodeDefinition",
          "label": "Logical And #57",
          "category": "other",
          "x": 4427.40625,
          "y": -116.00000000000034,
          "inputs": [
            {
              "id": "340",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "341",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "344",
              "name": "In2",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "229",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 2,
            "outputSocketCount": 1
          }
        },
        {
          "key": "Quest:33:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:63",
          "id": 63,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #63",
          "category": "condition",
          "x": 4135.21875,
          "y": 77.49999999999966,
          "inputs": [
            {
              "id": "350",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "334",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "346",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "Equal",
                "factName": "player_watched_falco_BD",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:34:WolvenKit.RED4.Types.questSceneNodeDefinition:64",
          "id": 64,
          "type": "questSceneNodeDefinition",
          "label": "Scene #64",
          "category": "scene",
          "x": 4094.71875,
          "y": -132.50000000000034,
          "inputs": [
            {
              "id": "352",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "221",
              "name": "arms_looted_in",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "353",
              "name": "Default INT",
              "kind": "Output"
            },
            {
              "id": "354",
              "name": "Default RET",
              "kind": "Output"
            },
            {
              "id": "343",
              "name": "arms_looted_out",
              "kind": "Output"
            }
          ],
          "properties": {
            "interruptionOperations": [],
            "notAllowedToBeFrozen": 0,
            "reapplyInterruptionOperationsAfterGameLoad": 0,
            "sceneFile": {
              "DepotPath": "mod\\quest\\scenes\\pride_david_quest_voiceline_arms_looted.scene",
              "Flags": "Soft"
            },
            "sceneLocation": {
              "kind": "scnWorldMarker",
              "nodeRef": "0",
              "tag": "None",
              "type": "NodeRef"
            },
            "syncToMusic": 0
          }
        },
        {
          "key": "Quest:35:WolvenKit.RED4.Types.questSceneNodeDefinition:65",
          "id": 65,
          "type": "questSceneNodeDefinition",
          "label": "Scene #65",
          "category": "scene",
          "x": -2435.28125,
          "y": 190.5,
          "inputs": [
            {
              "id": "356",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "359",
              "name": "pride_david_shard_read_in",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "357",
              "name": "Default INT",
              "kind": "Output"
            },
            {
              "id": "358",
              "name": "Default RET",
              "kind": "Output"
            },
            {
              "id": "52",
              "name": "pride_david_shard_read_out",
              "kind": "Output"
            }
          ],
          "properties": {
            "interruptionOperations": [],
            "notAllowedToBeFrozen": 0,
            "reapplyInterruptionOperationsAfterGameLoad": 0,
            "sceneFile": {
              "DepotPath": "mod\\quest\\scenes\\pride_david_quest_voiceline_shard_read.scene",
              "Flags": "Soft"
            },
            "sceneLocation": {
              "kind": "scnWorldMarker",
              "nodeRef": "0",
              "tag": "None",
              "type": "NodeRef"
            },
            "syncToMusic": 0
          }
        },
        {
          "key": "Quest:36:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:67",
          "id": 67,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #67",
          "category": "world",
          "x": -2847.46875,
          "y": 412.0,
          "inputs": [
            {
              "id": "363",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "364",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "361",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questTogglePrefabVariant_NodeType",
              "params": [
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_PL_ending_spaceport_locked",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "pride_david_quest_yukimura_unlocked",
                      "show": 1
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:37:WolvenKit.RED4.Types.questJournalNodeDefinition:71",
          "id": 71,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 5",
          "category": "journal",
          "x": -3352.65625,
          "y": 314.0000000000002,
          "inputs": [
            {
              "id": "369",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "370",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "373",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "374",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "375",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "366",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalEntry_NodeType",
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_5"
              },
              "sendNotification": 1
            }
          }
        },
        {
          "key": "Quest:38:WolvenKit.RED4.Types.questConditionNodeDefinition:72",
          "id": 72,
          "type": "questConditionNodeDefinition",
          "label": "Facts Db Condition #72",
          "category": "condition",
          "x": -3701.84375,
          "y": 230.5000000000001,
          "inputs": [
            {
              "id": "381",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "25",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "133",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "372",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "Greater",
                "factName": "q306_done",
                "value": 0
              }
            }
          }
        },
        {
          "key": "Quest:39:WolvenKit.RED4.Types.questJournalNodeDefinition:74",
          "id": 74,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 5",
          "category": "journal",
          "x": -1649.90625,
          "y": 412.0,
          "inputs": [
            {
              "id": "383",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "384",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "385",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "386",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "75",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "387",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalEntry_NodeType",
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_5"
              },
              "sendNotification": 1
            }
          }
        },
        {
          "key": "Quest:40:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:75",
          "id": 75,
          "type": "questLogicalXorNodeDefinition",
          "label": "Logical Xor #75",
          "category": "other",
          "x": -1082.21875,
          "y": 231.0,
          "inputs": [
            {
              "id": "393",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "156",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "389",
              "name": "In2",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "118",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 2,
            "outputSocketCount": 1
          }
        },
        {
          "key": "Quest:41:WolvenKit.RED4.Types.questJournalNodeDefinition:77",
          "id": 77,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 6",
          "category": "journal",
          "x": -2893.96875,
          "y": -651.9999999999999,
          "inputs": [
            {
              "id": "395",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "396",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "399",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "400",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "401",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "402",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_6"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:42:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:78",
          "id": 78,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #78",
          "category": "world",
          "x": -2366.78125,
          "y": -588.9999999999999,
          "inputs": [
            {
              "id": "408",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "404",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "54",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questTogglePrefabVariant_NodeType",
              "params": [
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_david_satara_new_location",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "satara_second_conflict",
                      "show": 1
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:43:WolvenKit.RED4.Types.questJournalNodeDefinition:80",
          "id": 80,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 6",
          "category": "journal",
          "x": -1649.90625,
          "y": -652.0,
          "inputs": [
            {
              "id": "411",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "412",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "413",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "414",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "59",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "415",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/sidequests/pride_david_martinez_quest/phase_01/objective_6"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:44:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:81",
          "id": 81,
          "type": "questLogicalXorNodeDefinition",
          "label": "Logical Xor #81",
          "category": "other",
          "x": -1082.21875,
          "y": -297.0,
          "inputs": [
            {
              "id": "421",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "417",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "146",
              "name": "In2",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "115",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 2,
            "outputSocketCount": 1
          }
        },
        {
          "key": "Quest:45:WolvenKit.RED4.Types.questConditionNodeDefinition:82",
          "id": 82,
          "type": "questConditionNodeDefinition",
          "label": "Logical Condition #82",
          "category": "condition",
          "x": -3270.15625,
          "y": -245.4999999999999,
          "inputs": [
            {
              "id": "432",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "27",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "398",
              "name": "True",
              "kind": "Output"
            },
            {
              "id": "123",
              "name": "False",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questLogicalCondition",
              "conditions": [
                {
                  "kind": "questFactsDBCondition",
                  "type": {
                    "kind": "questVarComparison_ConditionType",
                    "comparisonType": "Greater",
                    "factName": "q003_dumdum_dead",
                    "value": 0
                  }
                },
                {
                  "kind": "questFactsDBCondition",
                  "type": {
                    "kind": "questVarComparison_ConditionType",
                    "comparisonType": "Greater",
                    "factName": "q003_combat_scenario",
                    "value": 0
                  }
                },
                {
                  "kind": "questFactsDBCondition",
                  "type": {
                    "kind": "questVarComparison_ConditionType",
                    "comparisonType": "Greater",
                    "factName": "q003_no_deal",
                    "value": 0
                  }
                },
                {
                  "kind": "questFactsDBCondition",
                  "type": {
                    "kind": "questVarComparison_ConditionType",
                    "comparisonType": "Greater",
                    "factName": "q003_royce_dead",
                    "value": 0
                  }
                }
              ],
              "operation": "OR"
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:1",
          "fromSocket": "3",
          "to": "Quest:25:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:39",
          "toSocket": "5"
        },
        {
          "from": "Quest:29:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:48",
          "fromSocket": "10",
          "to": "Quest:1:WolvenKit.RED4.Types.questJournalNodeDefinition:3",
          "toSocket": "8"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questJournalNodeDefinition:3",
          "fromSocket": "14",
          "to": "Quest:9:WolvenKit.RED4.Types.questJournalNodeDefinition:14",
          "toSocket": "16"
        },
        {
          "from": "Quest:9:WolvenKit.RED4.Types.questJournalNodeDefinition:14",
          "fromSocket": "23",
          "to": "Quest:2:WolvenKit.RED4.Types.questJournalNodeDefinition:4",
          "toSocket": "21"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questJournalNodeDefinition:4",
          "fromSocket": "31",
          "to": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:41",
          "toSocket": "33"
        },
        {
          "from": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:41",
          "fromSocket": "46",
          "to": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "toSocket": "44"
        },
        {
          "from": "Quest:42:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:78",
          "fromSocket": "54",
          "to": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "toSocket": "44"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "55",
          "to": "Quest:13:WolvenKit.RED4.Types.questJournalNodeDefinition:24",
          "toSocket": "57"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "55",
          "to": "Quest:43:WolvenKit.RED4.Types.questJournalNodeDefinition:80",
          "toSocket": "59"
        },
        {
          "from": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:41",
          "fromSocket": "46",
          "to": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:5",
          "toSocket": "48"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:5",
          "fromSocket": "64",
          "to": "Quest:8:WolvenKit.RED4.Types.questJournalNodeDefinition:13",
          "toSocket": "66"
        },
        {
          "from": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:41",
          "fromSocket": "46",
          "to": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:6",
          "toSocket": "50"
        },
        {
          "from": "Quest:35:WolvenKit.RED4.Types.questSceneNodeDefinition:65",
          "fromSocket": "52",
          "to": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:6",
          "toSocket": "50"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:6",
          "fromSocket": "71",
          "to": "Quest:14:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "toSocket": "73"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:6",
          "fromSocket": "71",
          "to": "Quest:39:WolvenKit.RED4.Types.questJournalNodeDefinition:74",
          "toSocket": "75"
        },
        {
          "from": "Quest:10:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:15",
          "fromSocket": "83",
          "to": "Quest:6:WolvenKit.RED4.Types.questJournalNodeDefinition:8",
          "toSocket": "81"
        },
        {
          "from": "Quest:6:WolvenKit.RED4.Types.questJournalNodeDefinition:8",
          "fromSocket": "84",
          "to": "Quest:15:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:29",
          "toSocket": "86"
        },
        {
          "from": "Quest:21:WolvenKit.RED4.Types.questJournalNodeDefinition:35",
          "fromSocket": "93",
          "to": "Quest:7:WolvenKit.RED4.Types.questOutputNodeDefinition:9",
          "toSocket": "91"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questJournalNodeDefinition:13",
          "fromSocket": "99",
          "to": "Quest:10:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:15",
          "toSocket": "101"
        },
        {
          "from": "Quest:9:WolvenKit.RED4.Types.questJournalNodeDefinition:14",
          "fromSocket": "23",
          "to": "Quest:38:WolvenKit.RED4.Types.questConditionNodeDefinition:72",
          "toSocket": "25"
        },
        {
          "from": "Quest:9:WolvenKit.RED4.Types.questJournalNodeDefinition:14",
          "fromSocket": "23",
          "to": "Quest:45:WolvenKit.RED4.Types.questConditionNodeDefinition:82",
          "toSocket": "27"
        },
        {
          "from": "Quest:44:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:81",
          "fromSocket": "115",
          "to": "Quest:10:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:15",
          "toSocket": "113"
        },
        {
          "from": "Quest:40:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:75",
          "fromSocket": "118",
          "to": "Quest:10:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:15",
          "toSocket": "116"
        },
        {
          "from": "Quest:45:WolvenKit.RED4.Types.questConditionNodeDefinition:82",
          "fromSocket": "123",
          "to": "Quest:11:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "toSocket": "121"
        },
        {
          "from": "Quest:11:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "fromSocket": "35",
          "to": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:41",
          "toSocket": "33"
        },
        {
          "from": "Quest:38:WolvenKit.RED4.Types.questConditionNodeDefinition:72",
          "fromSocket": "133",
          "to": "Quest:12:WolvenKit.RED4.Types.questJournalNodeDefinition:19",
          "toSocket": "131"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questJournalNodeDefinition:19",
          "fromSocket": "37",
          "to": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:41",
          "toSocket": "33"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questJournalNodeDefinition:24",
          "fromSocket": "144",
          "to": "Quest:44:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:81",
          "toSocket": "146"
        },
        {
          "from": "Quest:14:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "fromSocket": "154",
          "to": "Quest:40:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:75",
          "toSocket": "156"
        },
        {
          "from": "Quest:15:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:29",
          "fromSocket": "163",
          "to": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:36",
          "toSocket": "165"
        },
        {
          "from": "Quest:24:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:38",
          "fromSocket": "170",
          "to": "Quest:16:WolvenKit.RED4.Types.questJournalNodeDefinition:30",
          "toSocket": "168"
        },
        {
          "from": "Quest:16:WolvenKit.RED4.Types.questJournalNodeDefinition:30",
          "fromSocket": "174",
          "to": "Quest:17:WolvenKit.RED4.Types.questJournalNodeDefinition:31",
          "toSocket": "176"
        },
        {
          "from": "Quest:17:WolvenKit.RED4.Types.questJournalNodeDefinition:31",
          "fromSocket": "184",
          "to": "Quest:18:WolvenKit.RED4.Types.questJournalNodeDefinition:32",
          "toSocket": "186"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questJournalNodeDefinition:32",
          "fromSocket": "194",
          "to": "Quest:28:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:47",
          "toSocket": "196"
        },
        {
          "from": "Quest:28:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:47",
          "fromSocket": "214",
          "to": "Quest:19:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:33",
          "toSocket": "212"
        },
        {
          "from": "Quest:19:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:33",
          "fromSocket": "219",
          "to": "Quest:34:WolvenKit.RED4.Types.questSceneNodeDefinition:64",
          "toSocket": "221"
        },
        {
          "from": "Quest:32:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:57",
          "fromSocket": "229",
          "to": "Quest:20:WolvenKit.RED4.Types.questJournalNodeDefinition:34",
          "toSocket": "227"
        },
        {
          "from": "Quest:20:WolvenKit.RED4.Types.questJournalNodeDefinition:34",
          "fromSocket": "230",
          "to": "Quest:21:WolvenKit.RED4.Types.questJournalNodeDefinition:35",
          "toSocket": "232"
        },
        {
          "from": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:36",
          "fromSocket": "246",
          "to": "Quest:23:WolvenKit.RED4.Types.questJournalNodeDefinition:37",
          "toSocket": "248"
        },
        {
          "from": "Quest:23:WolvenKit.RED4.Types.questJournalNodeDefinition:37",
          "fromSocket": "254",
          "to": "Quest:24:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:38",
          "toSocket": "256"
        },
        {
          "from": "Quest:25:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:39",
          "fromSocket": "266",
          "to": "Quest:27:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:44",
          "toSocket": "268"
        },
        {
          "from": "Quest:27:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:44",
          "fromSocket": "280",
          "to": "Quest:29:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:48",
          "toSocket": "282"
        },
        {
          "from": "Quest:28:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:47",
          "fromSocket": "214",
          "to": "Quest:31:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:52",
          "toSocket": "216"
        },
        {
          "from": "Quest:31:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:52",
          "fromSocket": "331",
          "to": "Quest:30:WolvenKit.RED4.Types.questPhaseNodeDefinition:51",
          "toSocket": "329"
        },
        {
          "from": "Quest:30:WolvenKit.RED4.Types.questPhaseNodeDefinition:51",
          "fromSocket": "332",
          "to": "Quest:33:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:63",
          "toSocket": "334"
        },
        {
          "from": "Quest:30:WolvenKit.RED4.Types.questPhaseNodeDefinition:51",
          "fromSocket": "218",
          "to": "Quest:31:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:52",
          "toSocket": "216"
        },
        {
          "from": "Quest:34:WolvenKit.RED4.Types.questSceneNodeDefinition:64",
          "fromSocket": "343",
          "to": "Quest:32:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:57",
          "toSocket": "341"
        },
        {
          "from": "Quest:33:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:63",
          "fromSocket": "346",
          "to": "Quest:32:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:57",
          "toSocket": "344"
        },
        {
          "from": "Quest:36:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:67",
          "fromSocket": "361",
          "to": "Quest:35:WolvenKit.RED4.Types.questSceneNodeDefinition:65",
          "toSocket": "359"
        },
        {
          "from": "Quest:37:WolvenKit.RED4.Types.questJournalNodeDefinition:71",
          "fromSocket": "366",
          "to": "Quest:36:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:67",
          "toSocket": "364"
        },
        {
          "from": "Quest:38:WolvenKit.RED4.Types.questConditionNodeDefinition:72",
          "fromSocket": "372",
          "to": "Quest:37:WolvenKit.RED4.Types.questJournalNodeDefinition:71",
          "toSocket": "370"
        },
        {
          "from": "Quest:39:WolvenKit.RED4.Types.questJournalNodeDefinition:74",
          "fromSocket": "387",
          "to": "Quest:40:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:75",
          "toSocket": "389"
        },
        {
          "from": "Quest:45:WolvenKit.RED4.Types.questConditionNodeDefinition:82",
          "fromSocket": "398",
          "to": "Quest:41:WolvenKit.RED4.Types.questJournalNodeDefinition:77",
          "toSocket": "396"
        },
        {
          "from": "Quest:41:WolvenKit.RED4.Types.questJournalNodeDefinition:77",
          "fromSocket": "402",
          "to": "Quest:42:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:78",
          "toSocket": "404"
        },
        {
          "from": "Quest:43:WolvenKit.RED4.Types.questJournalNodeDefinition:80",
          "fromSocket": "415",
          "to": "Quest:44:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:81",
          "toSocket": "417"
        }
      ]
    },
    {
      "id": "mod/quest/phases/pride_david_quest.questphase.51",
      "label": "Inline Phase #51",
      "resource": "mod/quest/phases/pride_david_quest.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "id": 0,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -596.0,
          "y": -139.5,
          "inputs": [
            {
              "id": "293",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "294",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "socketName": "In1"
          }
        },
        {
          "key": "Quest:1:WolvenKit.RED4.Types.questOutputNodeDefinition:1",
          "id": 1,
          "type": "questOutputNodeDefinition",
          "label": "Entry: Out1",
          "category": "other",
          "x": 387.0,
          "y": 47.99999999999997,
          "inputs": [
            {
              "id": "300",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "301",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [],
          "properties": {
            "socketName": "Out1",
            "type": "Terminating"
          }
        },
        {
          "key": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:4",
          "id": 4,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #4",
          "category": "condition",
          "x": -328.5,
          "y": -154.5,
          "inputs": [
            {
              "id": "306",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "296",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "307",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questTriggerCondition",
              "activatorRef": {
                "kind": "gameEntityReference",
                "dynamicEntityUniqueName": "None",
                "names": [],
                "reference": "0",
                "sceneActorContextName": "None",
                "slotName": "None",
                "type": "EntityRef"
              },
              "isPlayerActivator": 1,
              "triggerAreaRef": "#pride_falco_bd_trigger_area_trigger_area_-_default",
              "type": "IsOutside"
            }
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questOutputNodeDefinition:5",
          "id": 5,
          "type": "questOutputNodeDefinition",
          "label": "Entry: Loop",
          "category": "other",
          "x": 387.0,
          "y": -147.00000000000006,
          "inputs": [
            {
              "id": "311",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "312",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [],
          "properties": {
            "socketName": "Loop",
            "type": "Terminating"
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:7",
          "id": 7,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #7",
          "category": "other",
          "x": 140.0,
          "y": 25.49999999999997,
          "inputs": [
            {
              "id": "316",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "317",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "303",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_david_quest_started",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questSceneNodeDefinition:8",
          "id": 8,
          "type": "questSceneNodeDefinition",
          "label": "Scene #8",
          "category": "scene",
          "x": -365.0,
          "y": 25.5,
          "inputs": [
            {
              "id": "322",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "298",
              "name": "pride_martinez_braindance_in",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "319",
              "name": "pride_martinez_braindance_out",
              "kind": "Output"
            },
            {
              "id": "323",
              "name": "Default INT",
              "kind": "Output"
            },
            {
              "id": "324",
              "name": "Default RET",
              "kind": "Output"
            }
          ],
          "properties": {
            "interruptionOperations": [],
            "notAllowedToBeFrozen": 0,
            "reapplyInterruptionOperationsAfterGameLoad": 0,
            "sceneFile": {
              "DepotPath": "mod\\quest\\scenes\\pride_david_quest_braindance.scene",
              "Flags": "Soft"
            },
            "sceneLocation": {
              "kind": "scnWorldMarker",
              "nodeRef": "#pride_david_quest_braindance_marker_pride_david_quest_braindance_marker",
              "tag": "None",
              "type": "NodeRef"
            },
            "syncToMusic": 0
          }
        },
        {
          "key": "Quest:6:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:9",
          "id": 9,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #9",
          "category": "condition",
          "x": 142.5,
          "y": -154.50000000000003,
          "inputs": [
            {
              "id": "328",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "309",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "314",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "Less",
                "factName": "player_watched_falco_bd",
                "value": 1
              }
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "fromSocket": "294",
          "to": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:4",
          "toSocket": "296"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "fromSocket": "294",
          "to": "Quest:5:WolvenKit.RED4.Types.questSceneNodeDefinition:8",
          "toSocket": "298"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:7",
          "fromSocket": "303",
          "to": "Quest:1:WolvenKit.RED4.Types.questOutputNodeDefinition:1",
          "toSocket": "301"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:4",
          "fromSocket": "307",
          "to": "Quest:6:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:9",
          "toSocket": "309"
        },
        {
          "from": "Quest:6:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:9",
          "fromSocket": "314",
          "to": "Quest:3:WolvenKit.RED4.Types.questOutputNodeDefinition:5",
          "toSocket": "312"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questSceneNodeDefinition:8",
          "fromSocket": "319",
          "to": "Quest:4:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:7",
          "toSocket": "317"
        }
      ]
    }
  ]
};
