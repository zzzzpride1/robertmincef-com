window.fieldNotesQuestGraphs ??= {};
window.fieldNotesQuestGraphs["morgan-blackhand"] = {
  "schemaVersion": 1,
  "root": "base/quest/pride_morgan_blackhand_quest.questphase",
  "graphs": [
    {
      "id": "base/quest/pride_morgan_blackhand_quest.questphase",
      "label": "Pride Morgan Blackhand Quest",
      "resource": "base/quest/pride_morgan_blackhand_quest.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:1",
          "id": 1,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -4302.5,
          "y": -34.49999999999968,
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
          "label": "Journal: Pride Morgan Blackhand Quest",
          "category": "journal",
          "x": -1811.5,
          "y": -134.99999999999983,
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
                "realPath": "quests/sidequests/pride_morgan_blackhand_quest"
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
          "x": -859.5,
          "y": -134.9999999999999,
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
              "id": "24",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "25",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "26",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "27",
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
                "realPath": "quests/sidequests/pride_morgan_blackhand_quest/phase_01/objective_1"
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
          "x": 1422.5,
          "y": -49.50000000000003,
          "inputs": [
            {
              "id": "35",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "36",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "39",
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
                "itemID": "116992889045",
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
          "x": -107.5,
          "y": -49.49999999999994,
          "inputs": [
            {
              "id": "45",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "46",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "49",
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
                "itemID": "122542941756",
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
          "x": 2941.5,
          "y": -49.500000000000114,
          "inputs": [
            {
              "id": "55",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "56",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "59",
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
                "itemID": "127900834141",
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
          "label": "Journal: Pride Morgan Blackhand Quest",
          "category": "journal",
          "x": 3722.5,
          "y": -135.00000000000017,
          "inputs": [
            {
              "id": "63",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "64",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "65",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "66",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "67",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "70",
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
                "realPath": "quests/sidequests/pride_morgan_blackhand_quest"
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
          "x": 4090.5,
          "y": -42.00000000000019,
          "inputs": [
            {
              "id": "76",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "72",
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
          "x": 194.5,
          "y": -134.99999999999994,
          "inputs": [
            {
              "id": "78",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "79",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "80",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "81",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "51",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "82",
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
                "realPath": "quests/sidequests/pride_morgan_blackhand_quest/phase_01/objective_1"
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
          "label": "Journal: Pride Morgan Blackhand Quest Description",
          "category": "journal",
          "x": -1443.5,
          "y": -134.9999999999999,
          "inputs": [
            {
              "id": "88",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "16",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "89",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "90",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "91",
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
                "realPath": "quests/sidequests/pride_morgan_blackhand_quest/pride_morgan_blackhand_quest_description"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:10:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "id": 18,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 2",
          "category": "journal",
          "x": 670.5,
          "y": -135.0,
          "inputs": [
            {
              "id": "95",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "84",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "96",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "97",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "98",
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
                "realPath": "quests/sidequests/pride_morgan_blackhand_quest/phase_01/objective_2"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:11:WolvenKit.RED4.Types.questJournalNodeDefinition:19",
          "id": 19,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 3",
          "category": "journal",
          "x": 2189.5,
          "y": -135.00000000000006,
          "inputs": [
            {
              "id": "105",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "106",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "109",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "110",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "111",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "112",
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
                "realPath": "quests/sidequests/pride_morgan_blackhand_quest/phase_01/objective_3"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:12:WolvenKit.RED4.Types.questJournalNodeDefinition:24",
          "id": 24,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 2",
          "category": "journal",
          "x": 1713.5,
          "y": -135.00000000000006,
          "inputs": [
            {
              "id": "118",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "119",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "120",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "121",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "41",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "108",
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
                "realPath": "quests/sidequests/pride_morgan_blackhand_quest/phase_01/objective_2"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:13:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "id": 25,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Objective 3",
          "category": "journal",
          "x": 3246.5,
          "y": -135.00000000000017,
          "inputs": [
            {
              "id": "125",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "126",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "127",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "128",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "61",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "69",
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
                "realPath": "quests/sidequests/pride_morgan_blackhand_quest/phase_01/objective_3"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:14:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:28",
          "id": 28,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #28",
          "category": "condition",
          "x": -3448.5,
          "y": -49.499999999999716,
          "inputs": [
            {
              "id": "134",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "135",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "138",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questLogicalCondition",
              "conditions": [
                {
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
                  "triggerAreaRef": "#badlands_tr",
                  "type": "IsInside"
                }
              ],
              "operation": "AND"
            }
          }
        },
        {
          "key": "Quest:15:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:31",
          "id": 31,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #31",
          "category": "condition",
          "x": -3211.5,
          "y": -49.499999999999744,
          "inputs": [
            {
              "id": "144",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "140",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "145",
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
                "seconds": 5
              }
            }
          }
        },
        {
          "key": "Quest:16:WolvenKit.RED4.Types.questJournalNodeDefinition:32",
          "id": 32,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride Quest Message Dakota To V",
          "category": "journal",
          "x": -2974.5,
          "y": -119.99999999999977,
          "inputs": [
            {
              "id": "149",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "147",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "150",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "151",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "152",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "153",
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
                "realPath": "contacts/dakota/pride_dakota_phone_message/pride_quest_message_dakota_to_V"
              },
              "sendNotification": 1
            }
          }
        },
        {
          "key": "Quest:17:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:33",
          "id": 33,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #33",
          "category": "condition",
          "x": -2451.5,
          "y": -49.4999999999998,
          "inputs": [
            {
              "id": "162",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "155",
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
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryVisited_ConditionType",
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneConversation",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/dakota/pride_dakota_phone_message/pride_quest_message_dakota_to_V"
                },
                "visited": 1
              }
            }
          }
        },
        {
          "key": "Quest:18:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:35",
          "id": 35,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #35",
          "category": "world",
          "x": -3724.5,
          "y": -94.49999999999972,
          "inputs": [
            {
              "id": "164",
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
              "id": "137",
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
                  "prefabNodeRef": "#pride_quest_shards",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "shards_badlands",
                      "show": 0
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_quest_shards",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "shards_domingo",
                      "show": 0
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#pride_quest_shards",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "shards_dogtown",
                      "show": 0
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:19:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:36",
          "id": 36,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #36",
          "category": "world",
          "x": 1146.5,
          "y": -72.0,
          "inputs": [
            {
              "id": "170",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "101",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "38",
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
                  "prefabNodeRef": "#pride_quest_shards",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "shards_domingo",
                      "show": 1
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:20:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:37",
          "id": 37,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #37",
          "category": "world",
          "x": 2665.5,
          "y": -72.00000000000011,
          "inputs": [
            {
              "id": "173",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "114",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "58",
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
                  "prefabNodeRef": "#pride_quest_shards",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "shards_dogtown",
                      "show": 1
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:21:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:38",
          "id": 38,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #38",
          "category": "world",
          "x": -383.5,
          "y": -71.99999999999991,
          "inputs": [
            {
              "id": "176",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "29",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "48",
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
                  "prefabNodeRef": "#pride_quest_shards",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "shards_badlands",
                      "show": 1
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:39",
          "id": 39,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #39",
          "category": "condition",
          "x": -4071.5,
          "y": -64.49999999999969,
          "inputs": [
            {
              "id": "184",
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
              "id": "167",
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
                    "comparisonType": "GreaterOrEqual",
                    "factName": "dakota_smith_intro_v_interferred",
                    "value": 1
                  }
                },
                {
                  "kind": "questTimeCondition",
                  "type": {
                    "kind": "questGameTimeDelay_ConditionType",
                    "days": 0,
                    "hours": 0,
                    "minutes": 1,
                    "seconds": 0
                  }
                }
              ],
              "operation": "AND"
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:1",
          "fromSocket": "3",
          "to": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:39",
          "toSocket": "5"
        },
        {
          "from": "Quest:17:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:33",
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
          "fromSocket": "27",
          "to": "Quest:21:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:38",
          "toSocket": "29"
        },
        {
          "from": "Quest:19:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:36",
          "fromSocket": "38",
          "to": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "toSocket": "36"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "39",
          "to": "Quest:12:WolvenKit.RED4.Types.questJournalNodeDefinition:24",
          "toSocket": "41"
        },
        {
          "from": "Quest:21:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:38",
          "fromSocket": "48",
          "to": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:5",
          "toSocket": "46"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:5",
          "fromSocket": "49",
          "to": "Quest:8:WolvenKit.RED4.Types.questJournalNodeDefinition:13",
          "toSocket": "51"
        },
        {
          "from": "Quest:20:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:37",
          "fromSocket": "58",
          "to": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:6",
          "toSocket": "56"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:6",
          "fromSocket": "59",
          "to": "Quest:13:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "toSocket": "61"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "fromSocket": "69",
          "to": "Quest:6:WolvenKit.RED4.Types.questJournalNodeDefinition:8",
          "toSocket": "67"
        },
        {
          "from": "Quest:6:WolvenKit.RED4.Types.questJournalNodeDefinition:8",
          "fromSocket": "70",
          "to": "Quest:7:WolvenKit.RED4.Types.questOutputNodeDefinition:9",
          "toSocket": "72"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questJournalNodeDefinition:13",
          "fromSocket": "82",
          "to": "Quest:10:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "toSocket": "84"
        },
        {
          "from": "Quest:10:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "fromSocket": "99",
          "to": "Quest:19:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:36",
          "toSocket": "101"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questJournalNodeDefinition:24",
          "fromSocket": "108",
          "to": "Quest:11:WolvenKit.RED4.Types.questJournalNodeDefinition:19",
          "toSocket": "106"
        },
        {
          "from": "Quest:11:WolvenKit.RED4.Types.questJournalNodeDefinition:19",
          "fromSocket": "112",
          "to": "Quest:20:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:37",
          "toSocket": "114"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:35",
          "fromSocket": "137",
          "to": "Quest:14:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:28",
          "toSocket": "135"
        },
        {
          "from": "Quest:14:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:28",
          "fromSocket": "138",
          "to": "Quest:15:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:31",
          "toSocket": "140"
        },
        {
          "from": "Quest:15:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:31",
          "fromSocket": "145",
          "to": "Quest:16:WolvenKit.RED4.Types.questJournalNodeDefinition:32",
          "toSocket": "147"
        },
        {
          "from": "Quest:16:WolvenKit.RED4.Types.questJournalNodeDefinition:32",
          "fromSocket": "153",
          "to": "Quest:17:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:33",
          "toSocket": "155"
        },
        {
          "from": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:39",
          "fromSocket": "167",
          "to": "Quest:18:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:35",
          "toSocket": "165"
        }
      ]
    }
  ]
};
