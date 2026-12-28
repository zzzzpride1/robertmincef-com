window.fieldNotesQuestGraphs ??= {};
window.fieldNotesQuestGraphs["alt-gig"] = {
  "schemaVersion": 1,
  "root": "mod/quest/phases/gig/pride_alt_gig_master.questphase",
  "graphs": [
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_master.questphase",
      "label": "Pride Alt Gig Master",
      "resource": "mod/quest/phases/gig/pride_alt_gig_master.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questPhaseNodeDefinition:3",
          "id": 3,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #3",
          "category": "phase",
          "x": -285.0,
          "y": -139.49999999999997,
          "inputs": [
            {
              "id": "51",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "59",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "54",
              "name": "Out1",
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
          "child": "mod/quest/phases/gig/pride_alt_gig_master.questphase.3"
        },
        {
          "key": "Quest:1:WolvenKit.RED4.Types.questInputNodeDefinition:8",
          "id": 8,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -516.0,
          "y": -124.49999999999997,
          "inputs": [
            {
              "id": "61",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "53",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "socketName": "In1"
          }
        },
        {
          "key": "Quest:2:WolvenKit.RED4.Types.questPhaseNodeDefinition:11",
          "id": 11,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #11",
          "category": "phase",
          "x": -46.0,
          "y": -139.5,
          "inputs": [
            {
              "id": "63",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "56",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "64",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "phaseInstancePrefabs": [],
            "phaseResource": {
              "DepotPath": "mod\\quest\\phases\\gig\\pride_alt_gig_gameplay.questphase",
              "Flags": "Soft"
            },
            "saveLock": 0,
            "unfreezingTriggerNodeRef": "0"
          },
          "child": "mod/quest/phases/gig/pride_alt_gig_gameplay.questphase"
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questPhaseNodeDefinition:12",
          "id": 12,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #12",
          "category": "phase",
          "x": -40.5,
          "y": 40.5,
          "inputs": [
            {
              "id": "68",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "58",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "69",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "phaseInstancePrefabs": [],
            "phaseResource": {
              "DepotPath": "mod\\quest\\phases\\gig\\pride_alt_gig_combat.questphase",
              "Flags": "Soft"
            },
            "saveLock": 0,
            "unfreezingTriggerNodeRef": "0"
          },
          "child": "mod/quest/phases/gig/pride_alt_gig_combat.questphase"
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questPhaseNodeDefinition:13",
          "id": 13,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #13",
          "category": "phase",
          "x": 255.0,
          "y": -139.50000000000003,
          "inputs": [
            {
              "id": "71",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "66",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "72",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "phaseInstancePrefabs": [],
            "phaseResource": {
              "DepotPath": "mod\\quest\\phases\\gig\\pride_alt_gig_cleanup.questphase",
              "Flags": "Soft"
            },
            "saveLock": 0,
            "unfreezingTriggerNodeRef": "0"
          },
          "child": "mod/quest/phases/gig/pride_alt_gig_cleanup.questphase"
        }
      ],
      "edges": [
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questInputNodeDefinition:8",
          "fromSocket": "53",
          "to": "Quest:0:WolvenKit.RED4.Types.questPhaseNodeDefinition:3",
          "toSocket": "51"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPhaseNodeDefinition:3",
          "fromSocket": "54",
          "to": "Quest:2:WolvenKit.RED4.Types.questPhaseNodeDefinition:11",
          "toSocket": "56"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPhaseNodeDefinition:3",
          "fromSocket": "54",
          "to": "Quest:3:WolvenKit.RED4.Types.questPhaseNodeDefinition:12",
          "toSocket": "58"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questPhaseNodeDefinition:11",
          "fromSocket": "64",
          "to": "Quest:4:WolvenKit.RED4.Types.questPhaseNodeDefinition:13",
          "toSocket": "66"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_master.questphase.3",
      "label": "Inline Phase #3",
      "resource": "mod/quest/phases/gig/pride_alt_gig_master.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "id": 0,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -1068.5,
          "y": -41.99999999999991,
          "inputs": [
            {
              "id": "4",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "5",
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
          "x": 859.5,
          "y": -42.00000000000002,
          "inputs": [
            {
              "id": "9",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "10",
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
          "label": "Logical Condition #4",
          "category": "condition",
          "x": 328.5,
          "y": -94.49999999999999,
          "inputs": [
            {
              "id": "28",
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
              "id": "12",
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
                  "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_notifier",
                  "type": "IsInside"
                },
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterState_ConditionType",
                    "subType": {
                      "kind": "questCharacterState_PlayerSubType",
                      "locomotionComparisonType": "Equal",
                      "locomotionState": "Any",
                      "swimmingState": "Any",
                      "swimmingStateComparisonType": "Equal",
                      "takedownState": "Any",
                      "takedownStateComparisonType": "Equal",
                      "timeDilationComparisonType": "Equal",
                      "timeDilationState": "Any",
                      "upperBodyComparisonType": "Equal",
                      "upperBodyState": "Any",
                      "vehicleComparisonType": "NotEqual",
                      "vehicleState": "Driving",
                      "weaponComparisonType": "Equal",
                      "weaponState": "Any"
                    }
                  }
                },
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterState_ConditionType",
                    "subType": {
                      "kind": "questCharacterState_PlayerSubType",
                      "locomotionComparisonType": "Equal",
                      "locomotionState": "Any",
                      "swimmingState": "Any",
                      "swimmingStateComparisonType": "Equal",
                      "takedownState": "Any",
                      "takedownStateComparisonType": "Equal",
                      "timeDilationComparisonType": "Equal",
                      "timeDilationState": "Any",
                      "upperBodyComparisonType": "Equal",
                      "upperBodyState": "Any",
                      "vehicleComparisonType": "NotEqual",
                      "vehicleState": "Passenger",
                      "weaponComparisonType": "Equal",
                      "weaponState": "Any"
                    }
                  }
                },
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterStatusEffect_CondtionType",
                    "inverted": 1,
                    "isPlayer": 1,
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    },
                    "statusEffectID": "GameplayRestriction.VehicleScene"
                  }
                },
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterStatusEffect_CondtionType",
                    "inverted": 1,
                    "isPlayer": 1,
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    },
                    "statusEffectID": "GameplayRestriction.VehicleSceneFpp"
                  }
                },
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterStatusEffect_CondtionType",
                    "inverted": 1,
                    "isPlayer": 1,
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    },
                    "statusEffectID": "GameplayRestriction.VehicleSceneFppOnlyForward"
                  }
                }
              ],
              "operation": "AND"
            }
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questJournalNodeDefinition:5",
          "id": 5,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride Alt Gig Point Of Interest New",
          "category": "journal",
          "x": -124.5,
          "y": -86.99999999999997,
          "inputs": [
            {
              "id": "33",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "34",
              "name": "In",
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
              "kind": "questJournalChangeMappinPhase_NodeType",
              "notifyUI": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalPointOfInterestMappin",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "points_of_interest/street_stories/pride_alt_gig_point_of_interest_new"
              },
              "phase": "UndiscoveredPhase"
            }
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questJournalNodeDefinition:8",
          "id": 8,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride Alt Gig Point Of Interest New",
          "category": "journal",
          "x": -577.5,
          "y": -92.99999999999994,
          "inputs": [
            {
              "id": "40",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "41",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "44",
              "name": "Inactive",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "36",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalEntry_NodeType",
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalPointOfInterestMappin",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "points_of_interest/street_stories/pride_alt_gig_point_of_interest_new"
              },
              "sendNotification": 1
            }
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:9",
          "id": 9,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #9",
          "category": "condition",
          "x": -837.5,
          "y": -51.499999999999915,
          "inputs": [
            {
              "id": "50",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "7",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "43",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "factName": "q101_enable_side_content",
                "value": 1
              }
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "fromSocket": "5",
          "to": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:9",
          "toSocket": "7"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:4",
          "fromSocket": "12",
          "to": "Quest:1:WolvenKit.RED4.Types.questOutputNodeDefinition:1",
          "toSocket": "10"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questJournalNodeDefinition:5",
          "fromSocket": "31",
          "to": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:4",
          "toSocket": "29"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questJournalNodeDefinition:8",
          "fromSocket": "36",
          "to": "Quest:3:WolvenKit.RED4.Types.questJournalNodeDefinition:5",
          "toSocket": "34"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:9",
          "fromSocket": "43",
          "to": "Quest:4:WolvenKit.RED4.Types.questJournalNodeDefinition:8",
          "toSocket": "41"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_gameplay.questphase",
      "label": "Pride Alt Gig Gameplay",
      "resource": "mod/quest/phases/gig/pride_alt_gig_gameplay.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questPhaseNodeDefinition:1",
          "id": 1,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #1",
          "category": "phase",
          "x": 13.0,
          "y": -49.5,
          "inputs": [
            {
              "id": "1221",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1222",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1225",
              "name": "Out1",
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
          "child": "mod/quest/phases/gig/pride_alt_gig_gameplay.questphase.1"
        },
        {
          "key": "Quest:1:WolvenKit.RED4.Types.questInputNodeDefinition:4",
          "id": 4,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -222.0,
          "y": -36.49999999999998,
          "inputs": [
            {
              "id": "1227",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "1224",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "socketName": "In1"
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questInputNodeDefinition:4",
          "fromSocket": "1224",
          "to": "Quest:0:WolvenKit.RED4.Types.questPhaseNodeDefinition:1",
          "toSocket": "1222"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_combat.questphase",
      "label": "Pride Alt Gig Combat",
      "resource": "mod/quest/phases/gig/pride_alt_gig_combat.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "id": 0,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -339.5,
          "y": -34.49999999999999,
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
          "key": "Quest:1:WolvenKit.RED4.Types.questOutputNodeDefinition:1",
          "id": 1,
          "type": "questOutputNodeDefinition",
          "label": "Entry: Out1",
          "category": "other",
          "x": 130.5,
          "y": -42.00000000000002,
          "inputs": [
            {
              "id": "7",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "8",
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
          "key": "Quest:2:WolvenKit.RED4.Types.questPhaseNodeDefinition:2",
          "id": 2,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #2",
          "category": "phase",
          "x": -108.5,
          "y": -49.5,
          "inputs": [
            {
              "id": "1226",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "5",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "10",
              "name": "Out1",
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
          "child": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2"
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "fromSocket": "3",
          "to": "Quest:2:WolvenKit.RED4.Types.questPhaseNodeDefinition:2",
          "toSocket": "5"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questPhaseNodeDefinition:2",
          "fromSocket": "10",
          "to": "Quest:1:WolvenKit.RED4.Types.questOutputNodeDefinition:1",
          "toSocket": "8"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_cleanup.questphase",
      "label": "Pride Alt Gig Cleanup",
      "resource": "mod/quest/phases/gig/pride_alt_gig_cleanup.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:1",
          "id": 1,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -5970.0,
          "y": -34.4999999999993,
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
          "key": "Quest:1:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:2",
          "id": 2,
          "type": "questSpawnManagerNodeDefinition",
          "label": "Spawn Manager #2",
          "category": "other",
          "x": -5315.0,
          "y": -71.99999999999935,
          "inputs": [
            {
              "id": "8",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "9",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "12",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "actions": [
              {
                "kind": "questSpawnManagerNodeActionEntry",
                "type": {
                  "kind": "questCommunityTemplate_NodeType",
                  "action": "Deactivate",
                  "communityEntryName": "None",
                  "communityEntryPhaseName": "None",
                  "spawnerReference": "#arasaka_estate_gig_enemies_general"
                }
              }
            ]
          }
        },
        {
          "key": "Quest:2:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:3",
          "id": 3,
          "type": "questSpawnManagerNodeDefinition",
          "label": "Spawn Manager #3",
          "category": "other",
          "x": -4970.0,
          "y": -71.99999999999937,
          "inputs": [
            {
              "id": "17",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "14",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "18",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "actions": [
              {
                "kind": "questSpawnManagerNodeActionEntry",
                "type": {
                  "kind": "questCommunityTemplate_NodeType",
                  "action": "Deactivate",
                  "communityEntryName": "None",
                  "communityEntryPhaseName": "None",
                  "spawnerReference": "#arasaka_estate_gig_enemies_netrunner"
                }
              }
            ]
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:4",
          "id": 4,
          "type": "questSpawnManagerNodeDefinition",
          "label": "Spawn Manager #4",
          "category": "other",
          "x": -4614.0,
          "y": -71.99999999999939,
          "inputs": [
            {
              "id": "23",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "20",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "24",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "actions": [
              {
                "kind": "questSpawnManagerNodeActionEntry",
                "type": {
                  "kind": "questCommunityTemplate_NodeType",
                  "action": "Deactivate",
                  "communityEntryName": "None",
                  "communityEntryPhaseName": "None",
                  "spawnerReference": "#arasaka_estate_gig_enemies_sniper"
                }
              }
            ]
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questEventManagerNodeDefinition:5",
          "id": 5,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #5",
          "category": "other",
          "x": -4276.0,
          "y": -94.4999999999994,
          "inputs": [
            {
              "id": "29",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "26",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "30",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "controller",
            "event": {
              "kind": "QuestExecuteTransition",
              "transition": {
                "kind": "AreaTypeTransition",
                "listenerID": 0,
                "locked": 0,
                "transitionHour": 0,
                "transitionMode": "FORCED",
                "transitionTo": "DISABLED"
              }
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "SecurityAreaManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "#arasaka_estate_gig_pride_security_area_1",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "SecurityAreaControllerPS"
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:10",
          "id": 10,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #10",
          "category": "world",
          "x": -3295.0,
          "y": -79.49999999999946,
          "inputs": [
            {
              "id": "34",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "35",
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
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_001",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:6:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:11",
          "id": 11,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #11",
          "category": "world",
          "x": -3002.0,
          "y": -79.49999999999949,
          "inputs": [
            {
              "id": "43",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "40",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "44",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_002",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:7:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:12",
          "id": 12,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #12",
          "category": "world",
          "x": -2709.0,
          "y": -79.4999999999995,
          "inputs": [
            {
              "id": "49",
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
              "id": "50",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_003",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:8:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:13",
          "id": 13,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #13",
          "category": "world",
          "x": -2416.0,
          "y": -79.49999999999952,
          "inputs": [
            {
              "id": "55",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "52",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "56",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_004",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:9:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:14",
          "id": 14,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #14",
          "category": "world",
          "x": -2123.0,
          "y": -79.49999999999955,
          "inputs": [
            {
              "id": "61",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "58",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "62",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_005",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:10:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:15",
          "id": 15,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #15",
          "category": "world",
          "x": -1830.0,
          "y": -79.49999999999955,
          "inputs": [
            {
              "id": "67",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "64",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "68",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_006",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:11:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:16",
          "id": 16,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #16",
          "category": "world",
          "x": -1537.0,
          "y": -79.49999999999957,
          "inputs": [
            {
              "id": "73",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "70",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "74",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_007",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:12:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:17",
          "id": 17,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #17",
          "category": "world",
          "x": -1244.0,
          "y": -79.4999999999996,
          "inputs": [
            {
              "id": "79",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "76",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "80",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_008",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:13:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:18",
          "id": 18,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #18",
          "category": "world",
          "x": -951.0,
          "y": -79.4999999999996,
          "inputs": [
            {
              "id": "85",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "82",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "86",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_009",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:14:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:19",
          "id": 19,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #19",
          "category": "world",
          "x": -658.0,
          "y": -79.49999999999963,
          "inputs": [
            {
              "id": "91",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "88",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "92",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_010",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:15:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:20",
          "id": 20,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #20",
          "category": "world",
          "x": -365.0,
          "y": -79.49999999999966,
          "inputs": [
            {
              "id": "97",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "94",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "98",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_011",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:16:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:21",
          "id": 21,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #21",
          "category": "world",
          "x": -72.0,
          "y": -79.49999999999966,
          "inputs": [
            {
              "id": "103",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "100",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "104",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_012",
              "show": 1
            }
          }
        },
        {
          "key": "Quest:17:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:22",
          "id": 22,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #22",
          "category": "world",
          "x": 903.0,
          "y": -79.49999999999972,
          "inputs": [
            {
              "id": "109",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "110",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "113",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:18:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:24",
          "id": 24,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #24",
          "category": "world",
          "x": 1210.0,
          "y": -79.49999999999974,
          "inputs": [
            {
              "id": "118",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "115",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "119",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_1",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:19:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:25",
          "id": 25,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #25",
          "category": "world",
          "x": 1528.0,
          "y": -79.49999999999977,
          "inputs": [
            {
              "id": "124",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "121",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "125",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_2",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:20:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:26",
          "id": 26,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #26",
          "category": "world",
          "x": 1846.0,
          "y": -79.49999999999977,
          "inputs": [
            {
              "id": "130",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "127",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "131",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_3",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:21:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:27",
          "id": 27,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #27",
          "category": "world",
          "x": 2164.0,
          "y": -79.4999999999998,
          "inputs": [
            {
              "id": "136",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "133",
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
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_4",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:22:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:28",
          "id": 28,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #28",
          "category": "world",
          "x": 2482.0,
          "y": -79.49999999999983,
          "inputs": [
            {
              "id": "142",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "139",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "143",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_5",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:23:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:29",
          "id": 29,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #29",
          "category": "world",
          "x": 2800.0,
          "y": -79.49999999999983,
          "inputs": [
            {
              "id": "148",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "145",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "149",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_6",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:24:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:30",
          "id": 30,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #30",
          "category": "world",
          "x": 3118.0,
          "y": -79.49999999999986,
          "inputs": [
            {
              "id": "154",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "151",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "155",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_7",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:25:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:31",
          "id": 31,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #31",
          "category": "world",
          "x": 3436.0,
          "y": -79.49999999999989,
          "inputs": [
            {
              "id": "160",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "157",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "161",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_8",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:32",
          "id": 32,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #32",
          "category": "world",
          "x": 3754.0,
          "y": -79.4999999999999,
          "inputs": [
            {
              "id": "166",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "163",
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
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_9",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:27:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:33",
          "id": 33,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #33",
          "category": "world",
          "x": 4072.0,
          "y": -79.49999999999991,
          "inputs": [
            {
              "id": "172",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "169",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "173",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_10",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:28:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:34",
          "id": 34,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #34",
          "category": "world",
          "x": 4396.0,
          "y": -79.49999999999994,
          "inputs": [
            {
              "id": "178",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "175",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "179",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_11",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:29:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:35",
          "id": 35,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #35",
          "category": "world",
          "x": 4720.0,
          "y": -79.49999999999996,
          "inputs": [
            {
              "id": "184",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "181",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "185",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#arasaka_estate_gig_pride_alt_gig_camera_12",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:30:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:38",
          "id": 38,
          "type": "questInteractiveObjectManagerNodeDefinition",
          "label": "Device Manager Node Type #38",
          "category": "other",
          "x": 562.0,
          "y": -94.4999999999997,
          "inputs": [
            {
              "id": "190",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "191",
              "name": "In",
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
              "kind": "questDeviceManager_NodeType",
              "params": [
                {
                  "kind": "questDeviceManager_NodeTypeParams",
                  "actionProperties": [],
                  "deviceAction": "ForceUnpower",
                  "deviceControllerClass": "WindowControllerPS",
                  "entityRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [],
                    "reference": "0",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "objectRef": "#arasaka_estate_tunnel_sewer_hatch",
                  "slotName": "None"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:31:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:40",
          "id": 40,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #40",
          "category": "world",
          "x": -3657.0,
          "y": -94.49999999999945,
          "inputs": [
            {
              "id": "197",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "198",
              "name": "In",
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
              "kind": "questTogglePrefabVariant_NodeType",
              "params": [
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#quest_objective_computer_and_data_shard",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "computer_download",
                      "show": 0
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#quest_objective_computer_and_data_shard",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "data_shard",
                      "show": 0
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:32:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:41",
          "id": 41,
          "type": "questInteractiveObjectManagerNodeDefinition",
          "label": "Device Manager Node Type #41",
          "category": "other",
          "x": 221.0,
          "y": -94.49999999999969,
          "inputs": [
            {
              "id": "203",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "106",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "193",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questDeviceManager_NodeType",
              "params": [
                {
                  "kind": "questDeviceManager_NodeTypeParams",
                  "actionProperties": [
                    {
                      "kind": "questDeviceManager_ActionProperty",
                      "max": 0,
                      "min": 0,
                      "name": "ClosingSpeedMultiplier",
                      "value": {
                        "kind": "Float",
                        "Value": 0
                      }
                    }
                  ],
                  "deviceAction": "ForceClose",
                  "deviceControllerClass": "WindowControllerPS",
                  "entityRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [],
                    "reference": "0",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "objectRef": "#arasaka_estate_tunnel_sewer_hatch",
                  "slotName": "None"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:33:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:42",
          "id": 42,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #42",
          "category": "condition",
          "x": -5739.0,
          "y": -71.99999999999932,
          "inputs": [
            {
              "id": "213",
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
              "id": "11",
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
                  "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
                  "type": "IsOutside"
                },
                {
                  "kind": "questTimeCondition",
                  "type": {
                    "kind": "questGameTimeDelay_ConditionType",
                    "days": 0,
                    "hours": 3,
                    "minutes": 0,
                    "seconds": 0
                  }
                },
                {
                  "kind": "questFactsDBCondition",
                  "type": {
                    "kind": "questVarComparison_ConditionType",
                    "comparisonType": "GreaterOrEqual",
                    "factName": "pride_alt_gig_done",
                    "value": 1
                  }
                }
              ],
              "operation": "AND"
            }
          }
        },
        {
          "key": "Quest:34:WolvenKit.RED4.Types.questOutputNodeDefinition:43",
          "id": 43,
          "type": "questOutputNodeDefinition",
          "label": "Output #43",
          "category": "other",
          "x": 5758.0,
          "y": -42.00000000000002,
          "inputs": [
            {
              "id": "215",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "216",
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
          "key": "Quest:35:WolvenKit.RED4.Types.questEventManagerNodeDefinition:44",
          "id": 44,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #44",
          "category": "other",
          "x": -3968.0,
          "y": -94.49999999999943,
          "inputs": [
            {
              "id": "221",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "32",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "200",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "controller",
            "event": {
              "kind": "SetSecuritySystemState",
              "state": "SAFE"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "SecurityManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "#arasaka_estate_gig_pride_security_system",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "SecuritySystemControllerPS"
          }
        },
        {
          "key": "Quest:36:WolvenKit.RED4.Types.questEventManagerNodeDefinition:45",
          "id": 45,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #45",
          "category": "other",
          "x": 5044.0,
          "y": -94.49999999999999,
          "inputs": [
            {
              "id": "224",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "187",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "225",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "controller",
            "event": {
              "kind": "ResolveAllSkillchecksEvent"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "SkillcheckManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "#arasaka_estate_skill_check_doors_tech_check_door",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "ScriptableDeviceComponentPS"
          }
        },
        {
          "key": "Quest:37:WolvenKit.RED4.Types.questEventManagerNodeDefinition:46",
          "id": 46,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #46",
          "category": "other",
          "x": 5397.0,
          "y": -96.5,
          "inputs": [
            {
              "id": "230",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "227",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "218",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "controller",
            "event": {
              "kind": "ResolveAllSkillchecksEvent"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "SkillcheckManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "#arasaka_estate_skill_check_doors_body_check_door",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "ScriptableDeviceComponentPS"
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:1",
          "fromSocket": "3",
          "to": "Quest:33:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:42",
          "toSocket": "5"
        },
        {
          "from": "Quest:33:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:42",
          "fromSocket": "11",
          "to": "Quest:1:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:2",
          "toSocket": "9"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:2",
          "fromSocket": "12",
          "to": "Quest:2:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:3",
          "toSocket": "14"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:3",
          "fromSocket": "18",
          "to": "Quest:3:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:4",
          "toSocket": "20"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:4",
          "fromSocket": "24",
          "to": "Quest:4:WolvenKit.RED4.Types.questEventManagerNodeDefinition:5",
          "toSocket": "26"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questEventManagerNodeDefinition:5",
          "fromSocket": "30",
          "to": "Quest:35:WolvenKit.RED4.Types.questEventManagerNodeDefinition:44",
          "toSocket": "32"
        },
        {
          "from": "Quest:31:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:40",
          "fromSocket": "37",
          "to": "Quest:5:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:10",
          "toSocket": "35"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:10",
          "fromSocket": "38",
          "to": "Quest:6:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:11",
          "toSocket": "40"
        },
        {
          "from": "Quest:6:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:11",
          "fromSocket": "44",
          "to": "Quest:7:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:12",
          "toSocket": "46"
        },
        {
          "from": "Quest:7:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:12",
          "fromSocket": "50",
          "to": "Quest:8:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:13",
          "toSocket": "52"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:13",
          "fromSocket": "56",
          "to": "Quest:9:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:14",
          "toSocket": "58"
        },
        {
          "from": "Quest:9:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:14",
          "fromSocket": "62",
          "to": "Quest:10:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:15",
          "toSocket": "64"
        },
        {
          "from": "Quest:10:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:15",
          "fromSocket": "68",
          "to": "Quest:11:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:16",
          "toSocket": "70"
        },
        {
          "from": "Quest:11:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:16",
          "fromSocket": "74",
          "to": "Quest:12:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:17",
          "toSocket": "76"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:17",
          "fromSocket": "80",
          "to": "Quest:13:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:18",
          "toSocket": "82"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:18",
          "fromSocket": "86",
          "to": "Quest:14:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:19",
          "toSocket": "88"
        },
        {
          "from": "Quest:14:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:19",
          "fromSocket": "92",
          "to": "Quest:15:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:20",
          "toSocket": "94"
        },
        {
          "from": "Quest:15:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:20",
          "fromSocket": "98",
          "to": "Quest:16:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:21",
          "toSocket": "100"
        },
        {
          "from": "Quest:16:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:21",
          "fromSocket": "104",
          "to": "Quest:32:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:41",
          "toSocket": "106"
        },
        {
          "from": "Quest:30:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:38",
          "fromSocket": "112",
          "to": "Quest:17:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:22",
          "toSocket": "110"
        },
        {
          "from": "Quest:17:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:22",
          "fromSocket": "113",
          "to": "Quest:18:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:24",
          "toSocket": "115"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:24",
          "fromSocket": "119",
          "to": "Quest:19:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:25",
          "toSocket": "121"
        },
        {
          "from": "Quest:19:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:25",
          "fromSocket": "125",
          "to": "Quest:20:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:26",
          "toSocket": "127"
        },
        {
          "from": "Quest:20:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:26",
          "fromSocket": "131",
          "to": "Quest:21:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:27",
          "toSocket": "133"
        },
        {
          "from": "Quest:21:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:27",
          "fromSocket": "137",
          "to": "Quest:22:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:28",
          "toSocket": "139"
        },
        {
          "from": "Quest:22:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:28",
          "fromSocket": "143",
          "to": "Quest:23:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:29",
          "toSocket": "145"
        },
        {
          "from": "Quest:23:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:29",
          "fromSocket": "149",
          "to": "Quest:24:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:30",
          "toSocket": "151"
        },
        {
          "from": "Quest:24:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:30",
          "fromSocket": "155",
          "to": "Quest:25:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:31",
          "toSocket": "157"
        },
        {
          "from": "Quest:25:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:31",
          "fromSocket": "161",
          "to": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:32",
          "toSocket": "163"
        },
        {
          "from": "Quest:26:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:32",
          "fromSocket": "167",
          "to": "Quest:27:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:33",
          "toSocket": "169"
        },
        {
          "from": "Quest:27:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:33",
          "fromSocket": "173",
          "to": "Quest:28:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:34",
          "toSocket": "175"
        },
        {
          "from": "Quest:28:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:34",
          "fromSocket": "179",
          "to": "Quest:29:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:35",
          "toSocket": "181"
        },
        {
          "from": "Quest:29:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:35",
          "fromSocket": "185",
          "to": "Quest:36:WolvenKit.RED4.Types.questEventManagerNodeDefinition:45",
          "toSocket": "187"
        },
        {
          "from": "Quest:32:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:41",
          "fromSocket": "193",
          "to": "Quest:30:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:38",
          "toSocket": "191"
        },
        {
          "from": "Quest:35:WolvenKit.RED4.Types.questEventManagerNodeDefinition:44",
          "fromSocket": "200",
          "to": "Quest:31:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:40",
          "toSocket": "198"
        },
        {
          "from": "Quest:37:WolvenKit.RED4.Types.questEventManagerNodeDefinition:46",
          "fromSocket": "218",
          "to": "Quest:34:WolvenKit.RED4.Types.questOutputNodeDefinition:43",
          "toSocket": "216"
        },
        {
          "from": "Quest:36:WolvenKit.RED4.Types.questEventManagerNodeDefinition:45",
          "fromSocket": "225",
          "to": "Quest:37:WolvenKit.RED4.Types.questEventManagerNodeDefinition:46",
          "toSocket": "227"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_gameplay.questphase.1",
      "label": "Inline Phase #1",
      "resource": "mod/quest/phases/gig/pride_alt_gig_gameplay.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "id": 0,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -22973.1875,
          "y": -218.4999999999991,
          "inputs": [
            {
              "id": "4",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "5",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "socketName": "In1"
          }
        },
        {
          "key": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:1",
          "id": 1,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #1",
          "category": "condition",
          "x": -22376.8125,
          "y": -233.4999999999991,
          "inputs": [
            {
              "id": "10",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "11",
              "name": "In",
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
              "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_notifier",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:2:WolvenKit.RED4.Types.questJournalNodeDefinition:17",
          "id": 17,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Brief Gig",
          "category": "journal",
          "x": -20417.375,
          "y": -318.9999999999992,
          "inputs": [
            {
              "id": "18",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "19",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "22",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "23",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "24",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "25",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_brief_gig"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "id": 18,
          "type": "questJournalNodeDefinition",
          "label": "Journal: V Chooses",
          "category": "journal",
          "x": -18379.625,
          "y": -318.9999999999993,
          "inputs": [
            {
              "id": "31",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "32",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "35",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "36",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "37",
              "name": "Succeeded",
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
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalPhoneChoiceGroup",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/v_chooses"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questJournalNodeDefinition:22",
          "id": 22,
          "type": "questJournalNodeDefinition",
          "label": "Journal: V",
          "category": "journal",
          "x": -19902.6875,
          "y": -318.9999999999993,
          "inputs": [
            {
              "id": "48",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "27",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "49",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "50",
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
              "id": "52",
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
                "className": "gameJournalPhoneChoiceGroup",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/v"
              },
              "sendNotification": 1,
              "trackQuest": 0,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questJournalNodeDefinition:24",
          "id": 24,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Enter Arasaka Complex Tunnel",
          "category": "journal",
          "x": -14010.75,
          "y": 32.00000000000034,
          "inputs": [
            {
              "id": "58",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "59",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "62",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "63",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "64",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "65",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/enter_arasaka_complex_tunnel"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:6:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "id": 25,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Enter Arasaka Complex Front Door At Night",
          "category": "journal",
          "x": -14042.75,
          "y": -669.9999999999997,
          "inputs": [
            {
              "id": "71",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "72",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "75",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "76",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "77",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "78",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/enter_arasaka_complex_front_door_at_night"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:7:WolvenKit.RED4.Types.questJournalNodeDefinition:28",
          "id": 28,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Options",
          "category": "journal",
          "x": -18888.3125,
          "y": -318.9999999999993,
          "inputs": [
            {
              "id": "86",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "87",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "90",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "91",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "92",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "34",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_options"
              },
              "sendNotification": 1,
              "trackQuest": 0,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:8:WolvenKit.RED4.Types.questJournalNodeDefinition:46",
          "id": 46,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Download Data",
          "category": "journal",
          "x": -4733.1875,
          "y": -740.0000000000002,
          "inputs": [
            {
              "id": "96",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "97",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "100",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "101",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "102",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "103",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/download_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:9:WolvenKit.RED4.Types.questJournalNodeDefinition:47",
          "id": 47,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Loot Data Shard",
          "category": "journal",
          "x": 4157.375,
          "y": -740.0000000000008,
          "inputs": [
            {
              "id": "109",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "110",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "113",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "114",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "115",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "116",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/loot_data_shard"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:10:WolvenKit.RED4.Types.questJournalNodeDefinition:53",
          "id": 53,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Loot Data Shard",
          "category": "journal",
          "x": 5401.4375,
          "y": -740.0000000000008,
          "inputs": [
            {
              "id": "122",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "123",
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
              "id": "129",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/loot_data_shard"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:11:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:55",
          "id": 55,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #55",
          "category": "condition",
          "x": 4602.0625,
          "y": -654.5000000000008,
          "inputs": [
            {
              "id": "138",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "118",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "139",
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
                  "className": "gameJournalOnscreen",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "onscreens/gig_shards/pride_gig_quest_real_quest_shard_shard"
                },
                "visited": 1
              }
            }
          }
        },
        {
          "key": "Quest:12:WolvenKit.RED4.Types.questUIManagerNodeDefinition:58",
          "id": 58,
          "type": "questUIManagerNodeDefinition",
          "label": "Progress Bar Node Type #58",
          "category": "other",
          "x": -2389.9375,
          "y": -692.0000000000003,
          "inputs": [
            {
              "id": "143",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "144",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "147",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questProgressBar_NodeType",
              "bottomText": {
                "unk1": "0",
                "value": "LocKey#22165"
              },
              "duration": 7,
              "show": 1,
              "text": {
                "unk1": "0",
                "value": "LocKey#36334"
              },
              "type": "Undefined"
            }
          }
        },
        {
          "key": "Quest:13:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:59",
          "id": 59,
          "type": "questInteractiveObjectManagerNodeDefinition",
          "label": "Device Manager Node Type #59",
          "category": "other",
          "x": -2157.25,
          "y": -699.5000000000003,
          "inputs": [
            {
              "id": "152",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "149",
              "name": "In",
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
              "kind": "questDeviceManager_NodeType",
              "params": [
                {
                  "kind": "questDeviceManager_NodeTypeParams",
                  "actionProperties": [],
                  "deviceAction": "QuestForceDisconnectPersonalLink",
                  "deviceControllerClass": "ScriptableDeviceComponentPS",
                  "entityRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [],
                    "reference": "0",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "objectRef": "#arasaka_estate_quest_objects_and_assets_arasaka_estate_gig_computer_data_download",
                  "slotName": "None"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:14:WolvenKit.RED4.Types.questJournalNodeDefinition:73",
          "id": 73,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Stealth Objective",
          "category": "journal",
          "x": -5627.0625,
          "y": 481.9999999999999,
          "inputs": [
            {
              "id": "159",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "160",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "161",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "164",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "165",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "166",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/stealth_objective"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:15:WolvenKit.RED4.Types.questJournalNodeDefinition:75",
          "id": 75,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Stealth Objective",
          "category": "journal",
          "x": 15400.875,
          "y": -306.0000000000015,
          "inputs": [
            {
              "id": "170",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "171",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "172",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "173",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "174",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "177",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/stealth_objective"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:16:WolvenKit.RED4.Types.questJournalNodeDefinition:77",
          "id": 77,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Text V Option Clue 1",
          "category": "journal",
          "x": -17231.25,
          "y": 32.00000000000057,
          "inputs": [
            {
              "id": "183",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "184",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "187",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "188",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "189",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "190",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_text_v_option_clue_1"
              },
              "sendNotification": 1,
              "trackQuest": 0,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:17:WolvenKit.RED4.Types.questJournalNodeDefinition:78",
          "id": 78,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Text V Option Clue 2",
          "category": "journal",
          "x": -17231.25,
          "y": -669.9999999999994,
          "inputs": [
            {
              "id": "196",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "197",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "200",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "201",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "202",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "203",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_text_v_option_clue_2"
              },
              "sendNotification": 1,
              "trackQuest": 0,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:18:WolvenKit.RED4.Types.questJournalNodeDefinition:79",
          "id": 79,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Text V Option Clue 3",
          "category": "journal",
          "x": -17231.25,
          "y": -318.99999999999943,
          "inputs": [
            {
              "id": "209",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "210",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "213",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "214",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "215",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "216",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_text_v_option_clue_3"
              },
              "sendNotification": 1,
              "trackQuest": 0,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:19:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:81",
          "id": 81,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #81",
          "category": "condition",
          "x": -17899.9375,
          "y": -53.49999999999943,
          "inputs": [
            {
              "id": "225",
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
              "id": "186",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/v_chooses/v_option_clue_1"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:20:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:82",
          "id": 82,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #82",
          "category": "condition",
          "x": -17899.9375,
          "y": -413.49999999999943,
          "inputs": [
            {
              "id": "230",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "42",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "199",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/v_chooses/v_option_clue_2"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:21:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:83",
          "id": 83,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #83",
          "category": "condition",
          "x": -17899.9375,
          "y": -233.49999999999943,
          "inputs": [
            {
              "id": "235",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "40",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "212",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/v_chooses/v_option_clue_3"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:85",
          "id": 85,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #85",
          "category": "condition",
          "x": -5643.0625,
          "y": -654.5000000000001,
          "inputs": [
            {
              "id": "238",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "239",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "242",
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
              "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_data_download",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:23:WolvenKit.RED4.Types.questJournalNodeDefinition:86",
          "id": 86,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Download Data",
          "category": "journal",
          "x": -537.1875,
          "y": -740.0000000000005,
          "inputs": [
            {
              "id": "248",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "249",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "250",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "251",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "252",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "255",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/download_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:24:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:87",
          "id": 87,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #87",
          "category": "condition",
          "x": 3244.0,
          "y": -654.5000000000007,
          "inputs": [
            {
              "id": "262",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "263",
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
              "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_data_shard",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:25:WolvenKit.RED4.Types.questJournalNodeDefinition:88",
          "id": 88,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride Alt Gig Description",
          "category": "journal",
          "x": -21241.75,
          "y": -318.9999999999992,
          "inputs": [
            {
              "id": "270",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "271",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "274",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "275",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "276",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "277",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_description"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:26:WolvenKit.RED4.Types.questJournalNodeDefinition:89",
          "id": 89,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride Alt Gig Point Of Interest New",
          "category": "journal",
          "x": 21825.125,
          "y": -439.0000000000018,
          "inputs": [
            {
              "id": "283",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "284",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "289",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalChangeMappinPhase_NodeType",
              "notifyUI": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalPointOfInterestMappin",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "points_of_interest/street_stories/pride_alt_gig_point_of_interest_new"
              },
              "phase": "CompletedPhase"
            }
          }
        },
        {
          "key": "Quest:27:WolvenKit.RED4.Types.questJournalNodeDefinition:90",
          "id": 90,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Extra Reward",
          "category": "journal",
          "x": 19319.875,
          "y": -177.0000000000017,
          "inputs": [
            {
              "id": "295",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "296",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "299",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "300",
              "name": "Succeeded",
              "kind": "Input"
            },
            {
              "id": "301",
              "name": "Failed",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "302",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/extra_reward"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:28:WolvenKit.RED4.Types.questJournalNodeDefinition:92",
          "id": 92,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Find Missing Data",
          "category": "journal",
          "x": 2557.625,
          "y": -740.0000000000007,
          "inputs": [
            {
              "id": "308",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "309",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "312",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "313",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "314",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "315",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/find_missing_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:29:WolvenKit.RED4.Types.questJournalNodeDefinition:93",
          "id": 93,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Find Missing Data",
          "category": "journal",
          "x": 3703.6875,
          "y": -740.0000000000007,
          "inputs": [
            {
              "id": "321",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "322",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "323",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "324",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "268",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/find_missing_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:30:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:94",
          "id": 94,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #94",
          "category": "other",
          "x": 22512.5,
          "y": -416.5000000000019,
          "inputs": [
            {
              "id": "328",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "329",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "332",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_alt_gig_done",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:31:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:95",
          "id": 95,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #95",
          "category": "condition",
          "x": -6472.4375,
          "y": 552.4999999999999,
          "inputs": [
            {
              "id": "341",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "342",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "345",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questLogicalCondition",
              "conditions": [
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterCombat_ConditionType",
                    "inverted": 0,
                    "isPlayer": 1,
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    }
                  }
                },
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
                  "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
                  "type": "IsInside"
                }
              ],
              "operation": "AND"
            }
          }
        },
        {
          "key": "Quest:32:WolvenKit.RED4.Types.questJournalNodeDefinition:99",
          "id": 99,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Enter Arasaka Complex Front Door At Night",
          "category": "journal",
          "x": -12713.6875,
          "y": -400.9999999999998,
          "inputs": [
            {
              "id": "349",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "350",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "351",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "352",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "355",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "356",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/enter_arasaka_complex_front_door_at_night"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:33:WolvenKit.RED4.Types.questJournalNodeDefinition:100",
          "id": 100,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Enter Arasaka Complex Broken Wall",
          "category": "journal",
          "x": -7014.125,
          "y": 130.9999999999999,
          "inputs": [
            {
              "id": "362",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "363",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "364",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "365",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "366",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "373",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/enter_arasaka_complex_broken_wall"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:34:WolvenKit.RED4.Types.questJournalNodeDefinition:101",
          "id": 101,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Enter Arasaka Complex Tunnel",
          "category": "journal",
          "x": -7000.625,
          "y": -220.0000000000001,
          "inputs": [
            {
              "id": "379",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "380",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "381",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "382",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "372",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "383",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/enter_arasaka_complex_tunnel"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:35:WolvenKit.RED4.Types.questJournalNodeDefinition:105",
          "id": 105,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Find Data",
          "category": "journal",
          "x": -5162.375,
          "y": -740.0000000000002,
          "inputs": [
            {
              "id": "389",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "390",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "391",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "392",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "244",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/find_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:36:WolvenKit.RED4.Types.questOutputNodeDefinition:109",
          "id": 109,
          "type": "questOutputNodeDefinition",
          "label": "Output #109",
          "category": "other",
          "x": 22761.1875,
          "y": -394.0000000000019,
          "inputs": [
            {
              "id": "396",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "334",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [],
          "properties": {
            "socketName": "None",
            "type": "NonTerminating"
          }
        },
        {
          "key": "Quest:37:WolvenKit.RED4.Types.questJournalNodeDefinition:110",
          "id": 110,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Stealth Congrats",
          "category": "journal",
          "x": 9179.9375,
          "y": -487.0000000000011,
          "inputs": [
            {
              "id": "398",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "399",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "402",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "403",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "404",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "405",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/wakako_stealth_congrats"
              },
              "sendNotification": 1,
              "trackQuest": 0,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:38:WolvenKit.RED4.Types.questJournalNodeDefinition:111",
          "id": 111,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Stealth Mad",
          "category": "journal",
          "x": 9189.9375,
          "y": -136.00000000000102,
          "inputs": [
            {
              "id": "413",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "414",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "417",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "418",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "419",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "409",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/wakako_stealth_mad"
              },
              "sendNotification": 1,
              "trackQuest": 0,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:39:WolvenKit.RED4.Types.questConditionNodeDefinition:112",
          "id": 112,
          "type": "questConditionNodeDefinition",
          "label": "Facts Db Condition #112",
          "category": "condition",
          "x": 7213.1875,
          "y": -389.5000000000009,
          "inputs": [
            {
              "id": "425",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "426",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "429",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "432",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "Equal",
                "factName": "pride_alt_gig_stealth_failed",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:40:WolvenKit.RED4.Types.questEventManagerNodeDefinition:115",
          "id": 115,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #115",
          "category": "other",
          "x": 19860.0625,
          "y": -136.5000000000017,
          "inputs": [
            {
              "id": "437",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "304",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "438",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "controller",
            "event": {
              "kind": "AddItemForPlayerToPickUp",
              "actionName": "None",
              "actionWidgetPackage": {
                "kind": "SActionWidgetPackage",
                "action": null,
                "bckgroundTextureID": "0",
                "customData": null,
                "dependendActions": [],
                "displayName": "",
                "iconID": "None",
                "iconTextureID": "0",
                "isValid": 1,
                "isWidgetInactive": 0,
                "libraryID": "None",
                "libraryPath": {
                  "kind": "redResourceReferenceScriptToken",
                  "resource": {
                    "DepotPath": "0",
                    "Flags": "Soft"
                  }
                },
                "orientation": "Horizontal",
                "ownerID": {
                  "kind": "gamePersistentID",
                  "componentName": "None",
                  "entityHash": "0"
                },
                "ownerIDClassName": "None",
                "placement": "DOCKED",
                "textData": null,
                "wasInitalized": 0,
                "widget": null,
                "widgetName": "",
                "widgetState": "DEFAULT",
                "widgetTweakDBID": "0"
              },
              "activationTimeReduction": 0,
              "activeStatusEffect": "0",
              "attachedProgram": "0",
              "calculatedBaseCost": 0,
              "canSkipPayCost": 0,
              "canTriggerStim": 1,
              "clearanceLevel": 0,
              "costComponents": [],
              "deviceActionQueue": null,
              "disableSpread": 0,
              "duration": 0,
              "executor": null,
              "hasInteraction": 0,
              "inactiveReason": "",
              "inkWidgetID": "0",
              "interactionChoice": {
                "kind": "gameinteractionsChoice",
                "caption": "",
                "captionParts": {
                  "kind": "gameinteractionsChoiceCaption",
                  "parts": []
                },
                "choiceMetaData": {
                  "kind": "gameinteractionsChoiceMetaData",
                  "tweakDBID": "0",
                  "tweakDBName": "",
                  "type": {
                    "kind": "gameinteractionsChoiceTypeWrapper",
                    "properties": 0
                  }
                },
                "data": [],
                "doNotTurnOffPreventionSystem": 0,
                "lookAtDescriptor": {
                  "kind": "gameinteractionsChoiceLookAtDescriptor",
                  "offset": {
                    "kind": "Vector3",
                    "X": 0,
                    "Y": 0,
                    "Z": 0
                  },
                  "orbId": {
                    "kind": "gameinteractionsOrbID",
                    "id": 0
                  },
                  "slotName": "None",
                  "type": "Root"
                }
              },
              "interactionIconType": "0",
              "interactionLayer": "None",
              "isActionQueueingUsed": 0,
              "isActionRPGCheckDissabled": 0,
              "IsAppliedByMonowire": 0,
              "isInactive": 0,
              "isQueuedAction": 0,
              "isQuickHack": 0,
              "isSpiderbotAction": 0,
              "isTargetDead": 0,
              "localizedObjectName": "",
              "lootTable": "186193222602",
              "objectActionID": "0",
              "objectActionRecord": null,
              "paymentQuantity": 0,
              "prop": null,
              "proxyExecutor": null,
              "requesterID": {
                "kind": "entEntityID",
                "hash": "0"
              },
              "shouldActivateDevice": 0,
              "shouldAdd": 1,
              "spiderbotActionLocationOverride": "0",
              "wasPerformedOnOwner": 0,
              "widgetStyle": "DarkBlue"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "DropPointManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "$/03_night_city/c_westbrook/charter_hill/charter_hill_drop_points_prefab4IYFNKA/drop_point_003_prefabEAKILIY",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "DropPointControllerPS"
          }
        },
        {
          "key": "Quest:41:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:116",
          "id": 116,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #116",
          "category": "condition",
          "x": 20510.75,
          "y": -91.5000000000017,
          "inputs": [
            {
              "id": "444",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "440",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "445",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questDevice_ConditionType",
                "deviceConditionFunction": "IsRewardCollected",
                "deviceControllerClass": "DropPointControllerPS",
                "functionParameters": [],
                "objectRef": "$/03_night_city/c_westbrook/charter_hill/charter_hill_drop_points_prefab4IYFNKA/drop_point_003_prefabEAKILIY"
              }
            }
          }
        },
        {
          "key": "Quest:42:WolvenKit.RED4.Types.questJournalNodeDefinition:117",
          "id": 117,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Extra Reward",
          "category": "journal",
          "x": 21382.9375,
          "y": -136.00000000000182,
          "inputs": [
            {
              "id": "449",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "450",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "451",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "447",
              "name": "Succeeded",
              "kind": "Input"
            },
            {
              "id": "452",
              "name": "Failed",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "286",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/extra_reward"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:43:WolvenKit.RED4.Types.questJournalNodeDefinition:119",
          "id": 119,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride Alt Gig",
          "category": "journal",
          "x": 22279.8125,
          "y": -487.0000000000019,
          "inputs": [
            {
              "id": "456",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "457",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "458",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "459",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "291",
              "name": "Succeeded",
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
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 0,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuest",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/pride_alt_gig"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:44:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:120",
          "id": 120,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #120",
          "category": "condition",
          "x": -3205.625,
          "y": -654.5000000000003,
          "inputs": [
            {
              "id": "465",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "466",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "146",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questDevice_ConditionType",
                "deviceConditionFunction": "IsPersonalLinkConnected",
                "deviceControllerClass": "ScriptableDeviceComponentPS",
                "functionParameters": [],
                "objectRef": "#arasaka_estate_quest_objects_and_assets_arasaka_estate_gig_computer_data_download"
              }
            }
          }
        },
        {
          "key": "Quest:45:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:124",
          "id": 124,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #124",
          "category": "other",
          "x": -5973.75,
          "y": 552.4999999999999,
          "inputs": [
            {
              "id": "470",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "347",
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
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_alt_gig_stealth_failed",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:46:WolvenKit.RED4.Types.questJournalNodeDefinition:125",
          "id": 125,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Gig End Talk To Wakako",
          "category": "journal",
          "x": 7580.875,
          "y": -487.00000000000097,
          "inputs": [
            {
              "id": "473",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "431",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "474",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "475",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "476",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "477",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/gig_end_talk_to_wakako"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:47:WolvenKit.RED4.Types.questJournalNodeDefinition:126",
          "id": 126,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Gig End Talk To Wakako",
          "category": "journal",
          "x": 7580.875,
          "y": -136.0000000000009,
          "inputs": [
            {
              "id": "483",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "434",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "484",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "485",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "486",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "487",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/gig_end_talk_to_wakako"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:48:WolvenKit.RED4.Types.questJournalNodeDefinition:128",
          "id": 128,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Stealth Objective",
          "category": "journal",
          "x": -6967.625,
          "y": 481.9999999999999,
          "inputs": [
            {
              "id": "493",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "370",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "494",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "495",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "496",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "344",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/stealth_objective"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:49:WolvenKit.RED4.Types.questJournalNodeDefinition:129",
          "id": 129,
          "type": "questJournalNodeDefinition",
          "label": "Journal: V Finishes Gig",
          "category": "journal",
          "x": 8064.5625,
          "y": -487.000000000001,
          "inputs": [
            {
              "id": "500",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "479",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "501",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "502",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "503",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "504",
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
                "className": "gameJournalPhoneChoiceEntry",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v/v_finishes_gig"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:50:WolvenKit.RED4.Types.questJournalNodeDefinition:130",
          "id": 130,
          "type": "questJournalNodeDefinition",
          "label": "Journal: V Finishes Gig",
          "category": "journal",
          "x": 8064.5625,
          "y": -136.00000000000102,
          "inputs": [
            {
              "id": "510",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "489",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "511",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "512",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "513",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "514",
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
                "className": "gameJournalPhoneChoiceEntry",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v/v_finishes_gig"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:51:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:131",
          "id": 131,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #131",
          "category": "condition",
          "x": -95.5,
          "y": -654.5000000000005,
          "inputs": [
            {
              "id": "522",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "257",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "523",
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
                "seconds": 1
              }
            }
          }
        },
        {
          "key": "Quest:52:WolvenKit.RED4.Types.questJournalNodeDefinition:132",
          "id": 132,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Data Received",
          "category": "journal",
          "x": 620.875,
          "y": -740.0000000000006,
          "inputs": [
            {
              "id": "527",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "528",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "531",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "532",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "533",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "534",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_data_received"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:53:WolvenKit.RED4.Types.questRewardManagerNodeDefinition:133",
          "id": 133,
          "type": "questRewardManagerNodeDefinition",
          "label": "Give Reward Node Type #133",
          "category": "other",
          "x": 15849.5625,
          "y": -228.00000000000148,
          "inputs": [
            {
              "id": "540",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "179",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "541",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questGiveReward_NodeType",
              "rewards": [
                "194284431545"
              ]
            }
          }
        },
        {
          "key": "Quest:54:WolvenKit.RED4.Types.questRewardManagerNodeDefinition:134",
          "id": 134,
          "type": "questRewardManagerNodeDefinition",
          "label": "Give Reward Node Type #134",
          "category": "other",
          "x": 17822.8125,
          "y": -409.0000000000016,
          "inputs": [
            {
              "id": "546",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "547",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "550",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questGiveReward_NodeType",
              "rewards": [
                "160809973747"
              ]
            }
          }
        },
        {
          "key": "Quest:55:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:135",
          "id": 135,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #135",
          "category": "other",
          "x": -16659.5625,
          "y": -38.49999999999943,
          "inputs": [
            {
              "id": "555",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "192",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "556",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "v_chooses_enter_arasaka_complex_front_door_at_night",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:56:WolvenKit.RED4.Types.questJournalNodeDefinition:136",
          "id": 136,
          "type": "questJournalNodeDefinition",
          "label": "Journal: V Mad Arasaka Entrance Useless",
          "category": "journal",
          "x": -11072.625,
          "y": -400.99999999999983,
          "inputs": [
            {
              "id": "561",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "562",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "565",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "566",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "567",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "568",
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
                "className": "gameJournalPhoneChoiceEntry",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v_mad/v_mad_arasaka_entrance_useless"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:57:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:137",
          "id": 137,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #137",
          "category": "condition",
          "x": 6263.8125,
          "y": -654.5000000000009,
          "inputs": [
            {
              "id": "575",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "576",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "579",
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
              "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
              "type": "IsOutside"
            }
          }
        },
        {
          "key": "Quest:58:WolvenKit.RED4.Types.questJournalNodeDefinition:139",
          "id": 139,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Wisdom Nugget",
          "category": "journal",
          "x": -9721.25,
          "y": -400.9999999999999,
          "inputs": [
            {
              "id": "585",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "586",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "589",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "590",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "591",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "592",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/wakako_wisdom_nugget"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:59:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:140",
          "id": 140,
          "type": "questLogicalHubNodeDefinition",
          "label": "Logical Hub #140",
          "category": "other",
          "x": -12970.875,
          "y": 213.50000000000034,
          "inputs": [
            {
              "id": "598",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "599",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "604",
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
          "key": "Quest:60:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:141",
          "id": 141,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #141",
          "category": "condition",
          "x": -12632.6875,
          "y": 213.50000000000023,
          "inputs": [
            {
              "id": "616",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "606",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "617",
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
                  "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
                  "type": "IsInside"
                },
                {
                  "kind": "questFactsDBCondition",
                  "type": {
                    "kind": "questVarComparison_ConditionType",
                    "comparisonType": "Equal",
                    "factName": "pride_gig_active",
                    "value": 1
                  }
                }
              ],
              "operation": "AND"
            }
          }
        },
        {
          "key": "Quest:61:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:142",
          "id": 142,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #142",
          "category": "condition",
          "x": -12106.0,
          "y": 213.50000000000023,
          "inputs": [
            {
              "id": "627",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "621",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "608",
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
                  "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
                  "type": "IsOutside"
                },
                {
                  "kind": "questFactsDBCondition",
                  "type": {
                    "kind": "questVarComparison_ConditionType",
                    "comparisonType": "Greater",
                    "factName": "pride_gig_active",
                    "value": 0
                  }
                }
              ],
              "operation": "AND"
            }
          }
        },
        {
          "key": "Quest:62:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:143",
          "id": 143,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #143",
          "category": "other",
          "x": -12017.5,
          "y": 423.50000000000034,
          "inputs": [
            {
              "id": "629",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "619",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "630",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_v_inside_estate",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:63:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:144",
          "id": 144,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #144",
          "category": "other",
          "x": -11486.3125,
          "y": 213.50000000000023,
          "inputs": [
            {
              "id": "633",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "610",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "634",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_v_inside_estate",
              "setExactValue": 1,
              "value": 0
            }
          }
        },
        {
          "key": "Quest:64:WolvenKit.RED4.Types.questJournalNodeDefinition:149",
          "id": 149,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Leave Area",
          "category": "journal",
          "x": 5846.125,
          "y": -740.0000000000009,
          "inputs": [
            {
              "id": "637",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "131",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "638",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "639",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "640",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "578",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/leave_area"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:65:WolvenKit.RED4.Types.questJournalNodeDefinition:150",
          "id": 150,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Leave Area",
          "category": "journal",
          "x": 6688.5,
          "y": -475.0000000000009,
          "inputs": [
            {
              "id": "644",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "645",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "646",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "647",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "581",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "428",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/leave_area"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:66:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:152",
          "id": 152,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #152",
          "category": "condition",
          "x": -14718.4375,
          "y": -233.4999999999996,
          "inputs": [
            {
              "id": "654",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "655",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "662",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntry_ConditionType",
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneMessage",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_text_v_option_clue_3"
                },
                "state": "Read_"
              }
            }
          }
        },
        {
          "key": "Quest:67:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:153",
          "id": 153,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #153",
          "category": "condition",
          "x": -14718.4375,
          "y": -53.49999999999966,
          "inputs": [
            {
              "id": "669",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "659",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "61",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntry_ConditionType",
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneMessage",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_text_v_option_clue_2"
                },
                "state": "Read_"
              }
            }
          }
        },
        {
          "key": "Quest:68:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:154",
          "id": 154,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #154",
          "category": "condition",
          "x": -14718.4375,
          "y": -413.4999999999996,
          "inputs": [
            {
              "id": "674",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "661",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "74",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntry_ConditionType",
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneMessage",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_text_v_option_clue_1"
                },
                "state": "Read_"
              }
            }
          }
        },
        {
          "key": "Quest:69:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:156",
          "id": 156,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #156",
          "category": "condition",
          "x": -19467.0,
          "y": -233.49999999999932,
          "inputs": [
            {
              "id": "679",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "54",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "89",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/v/v_asks"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:70:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:162",
          "id": 162,
          "type": "questLogicalXorNodeDefinition",
          "label": "Logical Xor #162",
          "category": "other",
          "x": -16287.875,
          "y": -245.49999999999955,
          "inputs": [
            {
              "id": "681",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "682",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "685",
              "name": "In2",
              "kind": "Input"
            },
            {
              "id": "558",
              "name": "In3",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "688",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 3,
            "outputSocketCount": 1
          }
        },
        {
          "key": "Quest:71:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:166",
          "id": 166,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #166",
          "category": "other",
          "x": -16627.5625,
          "y": -458.4999999999995,
          "inputs": [
            {
              "id": "692",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "205",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "684",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "v_chooses_enter_arasaka_complex_tunnel",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:72:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:167",
          "id": 167,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #167",
          "category": "other",
          "x": -16641.0625,
          "y": -248.49999999999943,
          "inputs": [
            {
              "id": "695",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "218",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "687",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "v_chooses_enter_arasaka_complex_broken_wall",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:73:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:170",
          "id": 170,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #170",
          "category": "world",
          "x": -15082.125,
          "y": -278.49999999999955,
          "inputs": [
            {
              "id": "698",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "699",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "657",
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
                  "prefabNodeRef": "#quest_objective_computer_and_data_shard",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "computer_download",
                      "show": 1
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#quest_objective_computer_and_data_shard",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "data_shard",
                      "show": 1
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:74:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:171",
          "id": 171,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #171",
          "category": "world",
          "x": -22740.5,
          "y": -278.4999999999991,
          "inputs": [
            {
              "id": "704",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "7",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "13",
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
                  "prefabNodeRef": "#quest_objective_computer_and_data_shard",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "computer_download",
                      "show": 0
                    }
                  ]
                },
                {
                  "kind": "questTogglePrefabVariant_NodeTypeParams",
                  "prefabNodeRef": "#quest_objective_computer_and_data_shard",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "data_shard",
                      "show": 0
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:75:WolvenKit.RED4.Types.questEventManagerNodeDefinition:172",
          "id": 172,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #172",
          "category": "other",
          "x": -3740.3125,
          "y": -699.5000000000002,
          "inputs": [
            {
              "id": "708",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "709",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "468",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "None",
            "event": {
              "kind": "SetCustomPersonalLinkReason",
              "actionName": "None",
              "actionWidgetPackage": {
                "kind": "SActionWidgetPackage",
                "action": null,
                "bckgroundTextureID": "0",
                "customData": null,
                "dependendActions": [],
                "displayName": "",
                "iconID": "None",
                "iconTextureID": "0",
                "isValid": 1,
                "isWidgetInactive": 0,
                "libraryID": "None",
                "libraryPath": {
                  "kind": "redResourceReferenceScriptToken",
                  "resource": {
                    "DepotPath": "0",
                    "Flags": "Soft"
                  }
                },
                "orientation": "Horizontal",
                "ownerID": {
                  "kind": "gamePersistentID",
                  "componentName": "None",
                  "entityHash": "0"
                },
                "ownerIDClassName": "None",
                "placement": "DOCKED",
                "textData": null,
                "wasInitalized": 0,
                "widget": null,
                "widgetName": "",
                "widgetState": "DEFAULT",
                "widgetTweakDBID": "0"
              },
              "activationTimeReduction": 0,
              "activeStatusEffect": "0",
              "attachedProgram": "0",
              "calculatedBaseCost": 0,
              "canSkipPayCost": 0,
              "canTriggerStim": 1,
              "clearanceLevel": 0,
              "costComponents": [],
              "deviceActionQueue": null,
              "disableSpread": 0,
              "duration": 0,
              "executor": null,
              "hasInteraction": 0,
              "inactiveReason": "",
              "inkWidgetID": "0",
              "interactionChoice": {
                "kind": "gameinteractionsChoice",
                "caption": "",
                "captionParts": {
                  "kind": "gameinteractionsChoiceCaption",
                  "parts": []
                },
                "choiceMetaData": {
                  "kind": "gameinteractionsChoiceMetaData",
                  "tweakDBID": "0",
                  "tweakDBName": "",
                  "type": {
                    "kind": "gameinteractionsChoiceTypeWrapper",
                    "properties": 0
                  }
                },
                "data": [],
                "doNotTurnOffPreventionSystem": 0,
                "lookAtDescriptor": {
                  "kind": "gameinteractionsChoiceLookAtDescriptor",
                  "offset": {
                    "kind": "Vector3",
                    "X": 0,
                    "Y": 0,
                    "Z": 0
                  },
                  "orbId": {
                    "kind": "gameinteractionsOrbID",
                    "id": 0
                  },
                  "slotName": "None",
                  "type": "Root"
                }
              },
              "interactionIconType": "0",
              "interactionLayer": "None",
              "isActionQueueingUsed": 0,
              "isActionRPGCheckDissabled": 0,
              "IsAppliedByMonowire": 0,
              "isInactive": 0,
              "isQueuedAction": 0,
              "isQuickHack": 0,
              "isSpiderbotAction": 0,
              "isTargetDead": 0,
              "localizedObjectName": "",
              "objectActionID": "0",
              "objectActionRecord": null,
              "paymentQuantity": 0,
              "prop": null,
              "proxyExecutor": null,
              "reason": "Interactions.DownloadPerkRestrictedData",
              "requesterID": {
                "kind": "entEntityID",
                "hash": "0"
              },
              "shouldActivateDevice": 0,
              "spiderbotActionLocationOverride": "0",
              "wasPerformedOnOwner": 0,
              "widgetStyle": "DarkBlue"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "PersonalLinkManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "#arasaka_estate_quest_objects_and_assets_arasaka_estate_gig_computer_data_download",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "ScriptableDeviceComponentPS"
          }
        },
        {
          "key": "Quest:76:WolvenKit.RED4.Types.questEventManagerNodeDefinition:174",
          "id": 174,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #174",
          "category": "other",
          "x": -1606.5625,
          "y": -699.5000000000005,
          "inputs": [
            {
              "id": "714",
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
              "id": "715",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "None",
            "event": {
              "kind": "SetCustomPersonalLinkReason",
              "actionName": "None",
              "actionWidgetPackage": {
                "kind": "SActionWidgetPackage",
                "action": null,
                "bckgroundTextureID": "0",
                "customData": null,
                "dependendActions": [],
                "displayName": "",
                "iconID": "None",
                "iconTextureID": "0",
                "isValid": 1,
                "isWidgetInactive": 0,
                "libraryID": "None",
                "libraryPath": {
                  "kind": "redResourceReferenceScriptToken",
                  "resource": {
                    "DepotPath": "0",
                    "Flags": "Soft"
                  }
                },
                "orientation": "Horizontal",
                "ownerID": {
                  "kind": "gamePersistentID",
                  "componentName": "None",
                  "entityHash": "0"
                },
                "ownerIDClassName": "None",
                "placement": "DOCKED",
                "textData": null,
                "wasInitalized": 0,
                "widget": null,
                "widgetName": "",
                "widgetState": "DEFAULT",
                "widgetTweakDBID": "0"
              },
              "activationTimeReduction": 0,
              "activeStatusEffect": "0",
              "attachedProgram": "0",
              "calculatedBaseCost": 0,
              "canSkipPayCost": 0,
              "canTriggerStim": 1,
              "clearanceLevel": 0,
              "costComponents": [],
              "deviceActionQueue": null,
              "disableSpread": 0,
              "duration": 0,
              "executor": null,
              "hasInteraction": 0,
              "inactiveReason": "",
              "inkWidgetID": "0",
              "interactionChoice": {
                "kind": "gameinteractionsChoice",
                "caption": "",
                "captionParts": {
                  "kind": "gameinteractionsChoiceCaption",
                  "parts": []
                },
                "choiceMetaData": {
                  "kind": "gameinteractionsChoiceMetaData",
                  "tweakDBID": "0",
                  "tweakDBName": "",
                  "type": {
                    "kind": "gameinteractionsChoiceTypeWrapper",
                    "properties": 0
                  }
                },
                "data": [],
                "doNotTurnOffPreventionSystem": 0,
                "lookAtDescriptor": {
                  "kind": "gameinteractionsChoiceLookAtDescriptor",
                  "offset": {
                    "kind": "Vector3",
                    "X": 0,
                    "Y": 0,
                    "Z": 0
                  },
                  "orbId": {
                    "kind": "gameinteractionsOrbID",
                    "id": 0
                  },
                  "slotName": "None",
                  "type": "Root"
                }
              },
              "interactionIconType": "0",
              "interactionLayer": "None",
              "isActionQueueingUsed": 0,
              "isActionRPGCheckDissabled": 0,
              "IsAppliedByMonowire": 0,
              "isInactive": 0,
              "isQueuedAction": 0,
              "isQuickHack": 0,
              "isSpiderbotAction": 0,
              "isTargetDead": 0,
              "localizedObjectName": "",
              "objectActionID": "0",
              "objectActionRecord": null,
              "paymentQuantity": 0,
              "prop": null,
              "proxyExecutor": null,
              "reason": "Interactions.None",
              "requesterID": {
                "kind": "entEntityID",
                "hash": "0"
              },
              "shouldActivateDevice": 0,
              "spiderbotActionLocationOverride": "0",
              "wasPerformedOnOwner": 0,
              "widgetStyle": "LightBlue"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "PersonalLinkManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "#arasaka_estate_quest_objects_and_assets_arasaka_estate_gig_computer_data_download",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "ComputerControllerPS"
          }
        },
        {
          "key": "Quest:77:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:176",
          "id": 176,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #176",
          "category": "condition",
          "x": -21935.125,
          "y": -233.4999999999992,
          "inputs": [
            {
              "id": "721",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "16",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "722",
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
                "seconds": 1
              }
            }
          }
        },
        {
          "key": "Quest:78:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:177",
          "id": 177,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #177",
          "category": "condition",
          "x": 1159.5625,
          "y": -654.5000000000006,
          "inputs": [
            {
              "id": "729",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "536",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "730",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntry_ConditionType",
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneMessage",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_start_conversation/wakako_data_received"
                },
                "state": "Read_"
              }
            }
          }
        },
        {
          "key": "Quest:79:WolvenKit.RED4.Types.questJournalNodeDefinition:185",
          "id": 185,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Read Wakako Message",
          "category": "journal",
          "x": 143.1875,
          "y": -740.0000000000006,
          "inputs": [
            {
              "id": "734",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "525",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "735",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "736",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "737",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "530",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/read_wakako_message"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:80:WolvenKit.RED4.Types.questJournalNodeDefinition:186",
          "id": 186,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Read Wakako Message",
          "category": "journal",
          "x": 1802.25,
          "y": -740.0000000000006,
          "inputs": [
            {
              "id": "741",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "742",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "743",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "744",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "732",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "745",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/read_wakako_message"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:81:WolvenKit.RED4.Types.questJournalNodeDefinition:187",
          "id": 187,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Gig End Talk To Wakako",
          "category": "journal",
          "x": -12135.0,
          "y": -400.9999999999998,
          "inputs": [
            {
              "id": "751",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "358",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "752",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "753",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "754",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "755",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/gig_end_talk_to_wakako"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:82:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:190",
          "id": 190,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #190",
          "category": "condition",
          "x": 8568.25,
          "y": -401.500000000001,
          "inputs": [
            {
              "id": "764",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "506",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "401",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v/v_finishes_gig"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:83:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:191",
          "id": 191,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #191",
          "category": "condition",
          "x": -10450.9375,
          "y": -315.4999999999999,
          "inputs": [
            {
              "id": "769",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "570",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "588",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v_mad/v_mad_arasaka_entrance_useless"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:84:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:192",
          "id": 192,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #192",
          "category": "condition",
          "x": 8568.25,
          "y": -50.50000000000102,
          "inputs": [
            {
              "id": "774",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "516",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "416",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v/v_finishes_gig"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:85:WolvenKit.RED4.Types.questJournalNodeDefinition:193",
          "id": 193,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Find The Other Two Entrances",
          "category": "journal",
          "x": -8453.1875,
          "y": -401.0,
          "inputs": [
            {
              "id": "776",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "777",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "780",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "781",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "782",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "783",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/find_the_other_two_entrances"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:86:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:194",
          "id": 194,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #194",
          "category": "condition",
          "x": -12632.1875,
          "y": -580.4999999999998,
          "inputs": [
            {
              "id": "790",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "80",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "793",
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
              "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:87:WolvenKit.RED4.Types.questJournalNodeDefinition:195",
          "id": 195,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Find The Other Two Entrances",
          "category": "journal",
          "x": -7525.8125,
          "y": -401.0,
          "inputs": [
            {
              "id": "797",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "798",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "799",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "800",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "801",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "804",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/find_the_other_two_entrances"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:88:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:199",
          "id": 199,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #199",
          "category": "condition",
          "x": -7941.5,
          "y": -315.5,
          "inputs": [
            {
              "id": "811",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "785",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "803",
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
              "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:89:WolvenKit.RED4.Types.questJournalNodeDefinition:201",
          "id": 201,
          "type": "questJournalNodeDefinition",
          "label": "Journal: V Mad",
          "category": "journal",
          "x": -11591.3125,
          "y": -400.9999999999998,
          "inputs": [
            {
              "id": "813",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "757",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "814",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "815",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "816",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "564",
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
                "className": "gameJournalPhoneChoiceGroup",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v_mad"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:90:WolvenKit.RED4.Types.questJournalNodeDefinition:202",
          "id": 202,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Gig End Talk To Wakako",
          "category": "journal",
          "x": -8936.875,
          "y": -401.0,
          "inputs": [
            {
              "id": "820",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "821",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "822",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "823",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "824",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "779",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/gig_end_talk_to_wakako"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:91:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:203",
          "id": 203,
          "type": "questPauseConditionNodeDefinition",
          "label": "Ui Condition #203",
          "category": "condition",
          "x": -9175.5625,
          "y": -315.49999999999994,
          "inputs": [
            {
              "id": "832",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "594",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "826",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questUICondition",
              "type": {
                "kind": "questUIContextState_ConditionType",
                "active": 0,
                "state": "ModalPopup"
              }
            }
          }
        },
        {
          "key": "Quest:92:WolvenKit.RED4.Types.questJournalNodeDefinition:204",
          "id": 204,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Gig End Talk To Wakako",
          "category": "journal",
          "x": 14917.1875,
          "y": -306.00000000000136,
          "inputs": [
            {
              "id": "834",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "835",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "836",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "837",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "838",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "176",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/gig_end_talk_to_wakako"
              },
              "sendNotification": 0,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:93:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:205",
          "id": 205,
          "type": "questPauseConditionNodeDefinition",
          "label": "Ui Condition #205",
          "category": "condition",
          "x": 14678.5,
          "y": -305.5000000000014,
          "inputs": [
            {
              "id": "846",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "847",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "840",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questUICondition",
              "type": {
                "kind": "questUIContextState_ConditionType",
                "active": 0,
                "state": "ModalPopup"
              }
            }
          }
        },
        {
          "key": "Quest:94:WolvenKit.RED4.Types.questJournalNodeDefinition:206",
          "id": 206,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Gig End Talk To Wakako",
          "category": "journal",
          "x": 17082.125,
          "y": -487.00000000000153,
          "inputs": [
            {
              "id": "851",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "852",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "853",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "854",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "855",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "549",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/gig_end_talk_to_wakako"
              },
              "sendNotification": 1,
              "trackQuest": 0,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:95:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:207",
          "id": 207,
          "type": "questPauseConditionNodeDefinition",
          "label": "Ui Condition #207",
          "category": "condition",
          "x": 16702.9375,
          "y": -401.50000000000153,
          "inputs": [
            {
              "id": "863",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "864",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "857",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questUICondition",
              "type": {
                "kind": "questUIContextState_ConditionType",
                "active": 0,
                "state": "ModalPopup"
              }
            }
          }
        },
        {
          "key": "Quest:96:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:208",
          "id": 208,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Toggle Prefab Variant Node Type #208",
          "category": "world",
          "x": 2279.9375,
          "y": -677.0000000000007,
          "inputs": [
            {
              "id": "868",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "747",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "311",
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
                  "prefabNodeRef": "#quest_shard",
                  "variantStates": [
                    {
                      "kind": "questVariantState",
                      "name": "shard",
                      "show": 1
                    }
                  ]
                }
              ]
            }
          }
        },
        {
          "key": "Quest:97:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:209",
          "id": 209,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #209",
          "category": "other",
          "x": -15330.8125,
          "y": -248.49999999999955,
          "inputs": [
            {
              "id": "871",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "872",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "701",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_gig_active",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:98:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:210",
          "id": 210,
          "type": "questLogicalXorNodeDefinition",
          "label": "Logical Xor #210",
          "category": "other",
          "x": -13346.0625,
          "y": 119.00000000000034,
          "inputs": [
            {
              "id": "877",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "67",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "878",
              "name": "In2",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "601",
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
          "key": "Quest:99:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:211",
          "id": 211,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #211",
          "category": "condition",
          "x": -13464.0625,
          "y": -584.4999999999997,
          "inputs": [
            {
              "id": "883",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "82",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "886",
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
              "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_front_entrance",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:100:WolvenKit.RED4.Types.questJournalNodeDefinition:216",
          "id": 216,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Enter Arasaka Complex Front Door At Night",
          "category": "journal",
          "x": -11651.3125,
          "y": -751.9999999999998,
          "inputs": [
            {
              "id": "890",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "891",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "892",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "893",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "894",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "897",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/enter_arasaka_complex_front_door_at_night"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:101:WolvenKit.RED4.Types.questCutControlNodeDefinition:217",
          "id": 217,
          "type": "questCutControlNodeDefinition",
          "label": "Cut Control #217",
          "category": "other",
          "x": -12030.0,
          "y": -658.9999999999998,
          "inputs": [
            {
              "id": "903",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "795",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "885",
              "name": "CutSource",
              "kind": "CutSource"
            },
            {
              "id": "896",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "permanent": 0
          }
        },
        {
          "key": "Quest:102:WolvenKit.RED4.Types.questCutControlNodeDefinition:218",
          "id": 218,
          "type": "questCutControlNodeDefinition",
          "label": "Cut Control #218",
          "category": "other",
          "x": -12987.375,
          "y": -572.9999999999997,
          "inputs": [
            {
              "id": "905",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "888",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "792",
              "name": "CutSource",
              "kind": "CutSource"
            },
            {
              "id": "354",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "permanent": 0
          }
        },
        {
          "key": "Quest:103:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:219",
          "id": 219,
          "type": "questLogicalXorNodeDefinition",
          "label": "Logical Xor #219",
          "category": "other",
          "x": -6384.4375,
          "y": -146.5000000000001,
          "inputs": [
            {
              "id": "907",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "908",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "375",
              "name": "In2",
              "kind": "Input"
            },
            {
              "id": "385",
              "name": "In3",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "911",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 3,
            "outputSocketCount": 1
          }
        },
        {
          "key": "Quest:104:WolvenKit.RED4.Types.questJournalNodeDefinition:220",
          "id": 220,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Enter Arasaka Complex Broken Wall",
          "category": "journal",
          "x": -14024.25,
          "y": -318.99999999999966,
          "inputs": [
            {
              "id": "917",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "664",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "918",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "919",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "920",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "880",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/enter_arasaka_complex_broken_wall"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:105:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:221",
          "id": 221,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #221",
          "category": "condition",
          "x": -7477.8125,
          "y": 117.49999999999989,
          "inputs": [
            {
              "id": "925",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "603",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "368",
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
              "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:106:WolvenKit.RED4.Types.questJournalNodeDefinition:222",
          "id": 222,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Give Wakako Data",
          "category": "journal",
          "x": 21370.4375,
          "y": -487.0000000000018,
          "inputs": [
            {
              "id": "927",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "928",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "929",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "930",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "931",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "288",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/give_wakako_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:107:WolvenKit.RED4.Types.questJournalNodeDefinition:223",
          "id": 223,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Give Wakako Data",
          "category": "journal",
          "x": 16191.25,
          "y": -306.0000000000015,
          "inputs": [
            {
              "id": "937",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "543",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "938",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "939",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "940",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "941",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/give_wakako_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:108:WolvenKit.RED4.Types.questJournalNodeDefinition:224",
          "id": 224,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Give Wakako Data",
          "category": "journal",
          "x": 18300.0,
          "y": -487.0000000000016,
          "inputs": [
            {
              "id": "947",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "552",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "948",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "949",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "950",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "951",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/give_wakako_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:109:WolvenKit.RED4.Types.questJournalNodeDefinition:225",
          "id": 225,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Give Wakako Data",
          "category": "journal",
          "x": 18754.6875,
          "y": -177.0000000000016,
          "inputs": [
            {
              "id": "957",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "958",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "959",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "960",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "961",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "298",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/give_wakako_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:110:WolvenKit.RED4.Types.questEventManagerNodeDefinition:226",
          "id": 226,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #226",
          "category": "other",
          "x": 16998.625,
          "y": -136.5000000000016,
          "inputs": [
            {
              "id": "968",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "969",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "972",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "None",
            "event": {
              "kind": "DropPointRequest",
              "holder": {
                "kind": "gamePersistentID",
                "componentName": "None",
                "entityHash": "0"
              },
              "record": "168275420616",
              "status": "ACTIVE"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "DropPointSystem",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "$/03_night_city/c_westbrook/charter_hill/charter_hill_drop_points_prefab4IYFNKA/drop_point_003_prefabEAKILIY",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "None"
          }
        },
        {
          "key": "Quest:111:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:227",
          "id": 227,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #227",
          "category": "condition",
          "x": 16645.9375,
          "y": -220.50000000000148,
          "inputs": [
            {
              "id": "978",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "943",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "971",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questInventory_ConditionType",
                "comparisonType": "Greater",
                "isPlayer": 1,
                "itemID": "168275420616",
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
                "quantity": 0
              }
            }
          }
        },
        {
          "key": "Quest:112:WolvenKit.RED4.Types.questEventManagerNodeDefinition:228",
          "id": 228,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #228",
          "category": "other",
          "x": 17649.3125,
          "y": -136.5000000000016,
          "inputs": [
            {
              "id": "981",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "974",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "982",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "controller",
            "event": {
              "kind": "ReserveItemToThisDropPoint",
              "actionName": "None",
              "actionWidgetPackage": {
                "kind": "SActionWidgetPackage",
                "action": null,
                "bckgroundTextureID": "0",
                "customData": null,
                "dependendActions": [],
                "displayName": "",
                "iconID": "None",
                "iconTextureID": "0",
                "isValid": 1,
                "isWidgetInactive": 0,
                "libraryID": "None",
                "libraryPath": {
                  "kind": "redResourceReferenceScriptToken",
                  "resource": {
                    "DepotPath": "0",
                    "Flags": "Soft"
                  }
                },
                "orientation": "Horizontal",
                "ownerID": {
                  "kind": "gamePersistentID",
                  "componentName": "None",
                  "entityHash": "0"
                },
                "ownerIDClassName": "None",
                "placement": "DOCKED",
                "textData": null,
                "wasInitalized": 0,
                "widget": null,
                "widgetName": "",
                "widgetState": "DEFAULT",
                "widgetTweakDBID": "0"
              },
              "activationTimeReduction": 0,
              "activeStatusEffect": "0",
              "attachedProgram": "0",
              "calculatedBaseCost": 0,
              "canSkipPayCost": 0,
              "canTriggerStim": 1,
              "clearanceLevel": 0,
              "costComponents": [],
              "deviceActionQueue": null,
              "disableSpread": 0,
              "duration": 0,
              "executor": null,
              "hasInteraction": 0,
              "inactiveReason": "",
              "inkWidgetID": "0",
              "interactionChoice": {
                "kind": "gameinteractionsChoice",
                "caption": "",
                "captionParts": {
                  "kind": "gameinteractionsChoiceCaption",
                  "parts": []
                },
                "choiceMetaData": {
                  "kind": "gameinteractionsChoiceMetaData",
                  "tweakDBID": "0",
                  "tweakDBName": "",
                  "type": {
                    "kind": "gameinteractionsChoiceTypeWrapper",
                    "properties": 0
                  }
                },
                "data": [],
                "doNotTurnOffPreventionSystem": 0,
                "lookAtDescriptor": {
                  "kind": "gameinteractionsChoiceLookAtDescriptor",
                  "offset": {
                    "kind": "Vector3",
                    "X": 0,
                    "Y": 0,
                    "Z": 0
                  },
                  "orbId": {
                    "kind": "gameinteractionsOrbID",
                    "id": 0
                  },
                  "slotName": "None",
                  "type": "Root"
                }
              },
              "interactionIconType": "0",
              "interactionLayer": "None",
              "isActionQueueingUsed": 0,
              "isActionRPGCheckDissabled": 0,
              "IsAppliedByMonowire": 0,
              "isInactive": 0,
              "isQueuedAction": 0,
              "isQuickHack": 0,
              "isSpiderbotAction": 0,
              "isTargetDead": 0,
              "item": "168275420616",
              "localizedObjectName": "",
              "objectActionID": "0",
              "objectActionRecord": null,
              "paymentQuantity": 0,
              "prop": null,
              "proxyExecutor": null,
              "requesterID": {
                "kind": "entEntityID",
                "hash": "0"
              },
              "shouldActivateDevice": 0,
              "spiderbotActionLocationOverride": "0",
              "wasPerformedOnOwner": 0,
              "widgetStyle": "DarkBlue"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "DropPointManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "$/03_night_city/c_westbrook/charter_hill/charter_hill_drop_points_prefab4IYFNKA/drop_point_003_prefabEAKILIY",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "DropPointControllerPS"
          }
        },
        {
          "key": "Quest:113:WolvenKit.RED4.Types.questEventManagerNodeDefinition:229",
          "id": 229,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #229",
          "category": "other",
          "x": 19209.375,
          "y": -446.5000000000017,
          "inputs": [
            {
              "id": "987",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "988",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "991",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "None",
            "event": {
              "kind": "DropPointRequest",
              "holder": {
                "kind": "gamePersistentID",
                "componentName": "None",
                "entityHash": "0"
              },
              "record": "168275420616",
              "status": "ACTIVE"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "DropPointSystem",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "$/03_night_city/c_westbrook/charter_hill/charter_hill_drop_points_prefab4IYFNKA/drop_point_003_prefabEAKILIY",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "None"
          }
        },
        {
          "key": "Quest:114:WolvenKit.RED4.Types.questEventManagerNodeDefinition:230",
          "id": 230,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #230",
          "category": "other",
          "x": 19860.0625,
          "y": -446.5000000000017,
          "inputs": [
            {
              "id": "996",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "993",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "997",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "controller",
            "event": {
              "kind": "ReserveItemToThisDropPoint",
              "actionName": "None",
              "actionWidgetPackage": {
                "kind": "SActionWidgetPackage",
                "action": null,
                "bckgroundTextureID": "0",
                "customData": null,
                "dependendActions": [],
                "displayName": "",
                "iconID": "None",
                "iconTextureID": "0",
                "isValid": 1,
                "isWidgetInactive": 0,
                "libraryID": "None",
                "libraryPath": {
                  "kind": "redResourceReferenceScriptToken",
                  "resource": {
                    "DepotPath": "0",
                    "Flags": "Soft"
                  }
                },
                "orientation": "Horizontal",
                "ownerID": {
                  "kind": "gamePersistentID",
                  "componentName": "None",
                  "entityHash": "0"
                },
                "ownerIDClassName": "None",
                "placement": "DOCKED",
                "textData": null,
                "wasInitalized": 0,
                "widget": null,
                "widgetName": "",
                "widgetState": "DEFAULT",
                "widgetTweakDBID": "0"
              },
              "activationTimeReduction": 0,
              "activeStatusEffect": "0",
              "attachedProgram": "0",
              "calculatedBaseCost": 0,
              "canSkipPayCost": 0,
              "canTriggerStim": 1,
              "clearanceLevel": 0,
              "costComponents": [],
              "deviceActionQueue": null,
              "disableSpread": 0,
              "duration": 0,
              "executor": null,
              "hasInteraction": 0,
              "inactiveReason": "",
              "inkWidgetID": "0",
              "interactionChoice": {
                "kind": "gameinteractionsChoice",
                "caption": "",
                "captionParts": {
                  "kind": "gameinteractionsChoiceCaption",
                  "parts": []
                },
                "choiceMetaData": {
                  "kind": "gameinteractionsChoiceMetaData",
                  "tweakDBID": "0",
                  "tweakDBName": "",
                  "type": {
                    "kind": "gameinteractionsChoiceTypeWrapper",
                    "properties": 0
                  }
                },
                "data": [],
                "doNotTurnOffPreventionSystem": 0,
                "lookAtDescriptor": {
                  "kind": "gameinteractionsChoiceLookAtDescriptor",
                  "offset": {
                    "kind": "Vector3",
                    "X": 0,
                    "Y": 0,
                    "Z": 0
                  },
                  "orbId": {
                    "kind": "gameinteractionsOrbID",
                    "id": 0
                  },
                  "slotName": "None",
                  "type": "Root"
                }
              },
              "interactionIconType": "0",
              "interactionLayer": "None",
              "isActionQueueingUsed": 0,
              "isActionRPGCheckDissabled": 0,
              "IsAppliedByMonowire": 0,
              "isInactive": 0,
              "isQueuedAction": 0,
              "isQuickHack": 0,
              "isSpiderbotAction": 0,
              "isTargetDead": 0,
              "item": "168275420616",
              "localizedObjectName": "",
              "objectActionID": "0",
              "objectActionRecord": null,
              "paymentQuantity": 0,
              "prop": null,
              "proxyExecutor": null,
              "requesterID": {
                "kind": "entEntityID",
                "hash": "0"
              },
              "shouldActivateDevice": 0,
              "spiderbotActionLocationOverride": "0",
              "wasPerformedOnOwner": 0,
              "widgetStyle": "DarkBlue"
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "DropPointManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "$/03_night_city/c_westbrook/charter_hill/charter_hill_drop_points_prefab4IYFNKA/drop_point_003_prefabEAKILIY",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "DropPointControllerPS"
          }
        },
        {
          "key": "Quest:115:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:231",
          "id": 231,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #231",
          "category": "condition",
          "x": 18805.6875,
          "y": -401.50000000000165,
          "inputs": [
            {
              "id": "1003",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "953",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "990",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questInventory_ConditionType",
                "comparisonType": "Greater",
                "isPlayer": 1,
                "itemID": "168275420616",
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
                "quantity": 0
              }
            }
          }
        },
        {
          "key": "Quest:116:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:233",
          "id": 233,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #233",
          "category": "condition",
          "x": 18351.0,
          "y": -91.50000000000159,
          "inputs": [
            {
              "id": "1007",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "984",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "963",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questInventory_ConditionType",
                "comparisonType": "Less",
                "isPlayer": 1,
                "itemID": "168275420616",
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
          "key": "Quest:117:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:234",
          "id": 234,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #234",
          "category": "condition",
          "x": 20764.25,
          "y": -401.50000000000176,
          "inputs": [
            {
              "id": "1011",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "999",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "933",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questInventory_ConditionType",
                "comparisonType": "Less",
                "isPlayer": 1,
                "itemID": "168275420616",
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
          "key": "Quest:118:WolvenKit.RED4.Types.questItemManagerNodeDefinition:235",
          "id": 235,
          "type": "questItemManagerNodeDefinition",
          "label": "Add Remove Item Node Type #235",
          "category": "other",
          "x": 5097.75,
          "y": -699.5000000000008,
          "inputs": [
            {
              "id": "1013",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "141",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "128",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questAddRemoveItem_NodeType",
              "params": [
                {
                  "kind": "questAddRemoveItem_NodeTypeParams",
                  "entityRef": null,
                  "flagItemAddedCallbackAsSilent": 0,
                  "isPlayer": 1,
                  "itemID": "168275420616",
                  "itemIDsToIgnoreOnRemove": [],
                  "nodeType": "AddItem",
                  "objectRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [],
                    "reference": "0",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "quantity": 1,
                  "removeAllQuantity": 0,
                  "sendNotification": 0,
                  "tagsToIgnoreOnRemove": [],
                  "tagToRemove": "None"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:119:WolvenKit.RED4.Types.questEventManagerNodeDefinition:236",
          "id": 236,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #236",
          "category": "other",
          "x": -4275.0,
          "y": -684.5000000000002,
          "inputs": [
            {
              "id": "1018",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "105",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "711",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "None",
            "event": {
              "kind": "gameSetAsQuestImportantEvent",
              "isImportant": 1,
              "propagateToSlaves": 1
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "PlayerGuidance",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "#arasaka_estate_quest_objects_and_assets_arasaka_estate_gig_computer_data_download",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "None"
          }
        },
        {
          "key": "Quest:120:WolvenKit.RED4.Types.questEventManagerNodeDefinition:237",
          "id": 237,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #237",
          "category": "other",
          "x": -1071.875,
          "y": -684.5000000000005,
          "inputs": [
            {
              "id": "1021",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "717",
              "name": "In",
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
            "componentName": "None",
            "event": {
              "kind": "gameSetAsQuestImportantEvent",
              "isImportant": 0,
              "propagateToSlaves": 1
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "PlayerGuidance",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "#arasaka_estate_quest_objects_and_assets_arasaka_estate_gig_computer_data_download",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "None"
          }
        },
        {
          "key": "Quest:121:WolvenKit.RED4.Types.questJournalNodeDefinition:239",
          "id": 239,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Stealth Objective",
          "category": "journal",
          "x": -10986.125,
          "y": -751.9999999999999,
          "inputs": [
            {
              "id": "1023",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "899",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1024",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1025",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1026",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "915",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/stealth_objective"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:122:WolvenKit.RED4.Types.questJournalNodeDefinition:240",
          "id": 240,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Stealth Objective",
          "category": "journal",
          "x": -6967.625,
          "y": -571.0000000000001,
          "inputs": [
            {
              "id": "1030",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "806",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1031",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1032",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1033",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "910",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": 1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/stealth_objective"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:123:WolvenKit.RED4.Types.questJournalNodeDefinition:241",
          "id": 241,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Pride Alt Gig Point Of Interest New",
          "category": "journal",
          "x": -21696.4375,
          "y": -270.9999999999992,
          "inputs": [
            {
              "id": "1037",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "724",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "273",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalChangeMappinPhase_NodeType",
              "notifyUI": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalPointOfInterestMappin",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "points_of_interest/street_stories/pride_alt_gig_point_of_interest_new"
              },
              "phase": "DiscoveredPhase"
            }
          }
        },
        {
          "key": "Quest:124:WolvenKit.RED4.Types.questCheckpointNodeDefinition:242",
          "id": 242,
          "type": "questCheckpointNodeDefinition",
          "label": "Checkpoint #242",
          "category": "other",
          "x": 3011.3125,
          "y": -654.5000000000007,
          "inputs": [
            {
              "id": "1041",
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
              "id": "265",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "additionalEndGameRewardsTweak": [],
            "debugString": "after_download_data",
            "endGameSave": 0,
            "ignoreSaveLocks": 0,
            "pointOfNoReturn": 0,
            "retryOnFailure": 0,
            "saveLock": 0
          }
        },
        {
          "key": "Quest:125:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:243",
          "id": 243,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #243",
          "category": "condition",
          "x": -5075.375,
          "y": -389.50000000000017,
          "inputs": [
            {
              "id": "1046",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "246",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1047",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntry_ConditionType",
                "path": {
                  "kind": "gameJournalPath",
                  "className": "None",
                  "editorPath": "",
                  "fileEntryIndex": -1,
                  "realPath": ""
                },
                "state": "Read_"
              }
            }
          }
        },
        {
          "key": "Quest:126:WolvenKit.RED4.Types.questJournalNodeDefinition:244",
          "id": 244,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Find Weapon Optional",
          "category": "journal",
          "x": -4749.6875,
          "y": -389.0000000000002,
          "inputs": [
            {
              "id": "1051",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1049",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1052",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1053",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1054",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1055",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": 1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/find_weapon_optional"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:127:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:245",
          "id": 245,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #245",
          "category": "condition",
          "x": 6747.0,
          "y": -654.5000000000009,
          "inputs": [
            {
              "id": "1063",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "583",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1064",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questInventory_ConditionType",
                "comparisonType": "Less",
                "isPlayer": 1,
                "itemID": "125368097750",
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
          "key": "Quest:128:WolvenKit.RED4.Types.questJournalNodeDefinition:246",
          "id": 246,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Find Weapon Optional",
          "category": "journal",
          "x": 7106.1875,
          "y": -740.0000000000009,
          "inputs": [
            {
              "id": "1068",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1069",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1066",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1070",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1071",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1072",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": 1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/find_weapon_optional"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:129:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:247",
          "id": 247,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #247",
          "category": "condition",
          "x": -4162.0,
          "y": -303.5000000000002,
          "inputs": [
            {
              "id": "1078",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1057",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1079",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questInventory_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "isPlayer": 1,
                "itemID": "125368097750",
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
          "key": "Quest:130:WolvenKit.RED4.Types.questJournalNodeDefinition:248",
          "id": 248,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Find Weapon Optional",
          "category": "journal",
          "x": -3710.3125,
          "y": -389.0000000000002,
          "inputs": [
            {
              "id": "1083",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1084",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1085",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1086",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1081",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1087",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalQuestEntry_NodeType",
              "optional": 1,
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalQuestObjective",
                "editorPath": "",
                "fileEntryIndex": 1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/find_weapon_optional"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:131:WolvenKit.RED4.Types.questConditionNodeDefinition:249",
          "id": 249,
          "type": "questConditionNodeDefinition",
          "label": "Facts Db Condition #249",
          "category": "condition",
          "x": 12075.375,
          "y": -401.50000000000125,
          "inputs": [
            {
              "id": "1093",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1094",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1097",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "1100",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "Equal",
                "factName": "ma_wbr_nok_04_finished",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:132:WolvenKit.RED4.Types.questJournalNodeDefinition:255",
          "id": 255,
          "type": "questJournalNodeDefinition",
          "label": "Journal: V Asks Project Lazarus",
          "category": "journal",
          "x": 9727.625,
          "y": -472.0000000000011,
          "inputs": [
            {
              "id": "1104",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "407",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1105",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1106",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1107",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1108",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalEntry_NodeType",
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalPhoneChoiceEntry",
                "editorPath": "",
                "fileEntryIndex": 1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v_question/v_asks_project_lazarus"
              },
              "sendNotification": 1
            }
          }
        },
        {
          "key": "Quest:133:WolvenKit.RED4.Types.questJournalNodeDefinition:256",
          "id": 256,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako No Idea",
          "category": "journal",
          "x": 11017.0,
          "y": -487.0000000000012,
          "inputs": [
            {
              "id": "1114",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1115",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1118",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1119",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1120",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1121",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/wakako_no_idea"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:134:WolvenKit.RED4.Types.questJournalNodeDefinition:258",
          "id": 258,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Text About Diana",
          "category": "journal",
          "x": 11523.6875,
          "y": -487.0000000000012,
          "inputs": [
            {
              "id": "1127",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1123",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1128",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1129",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1130",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1096",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": -1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/wakako_text_about_diana"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:135:WolvenKit.RED4.Types.questJournalNodeDefinition:260",
          "id": 260,
          "type": "questJournalNodeDefinition",
          "label": "Journal: V Doesnt Knows About Diana",
          "category": "journal",
          "x": 12326.0625,
          "y": -472.00000000000125,
          "inputs": [
            {
              "id": "1134",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1099",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1135",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1136",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1137",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1138",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalEntry_NodeType",
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalPhoneChoiceEntry",
                "editorPath": "",
                "fileEntryIndex": 1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v_diana/v_doesnt_knows_about_diana"
              },
              "sendNotification": 1
            }
          }
        },
        {
          "key": "Quest:136:WolvenKit.RED4.Types.questJournalNodeDefinition:261",
          "id": 261,
          "type": "questJournalNodeDefinition",
          "label": "Journal: V Knows About Diana",
          "category": "journal",
          "x": 12345.0625,
          "y": -151.00000000000125,
          "inputs": [
            {
              "id": "1144",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1102",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1145",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1146",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1147",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1148",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questJournalEntry_NodeType",
              "path": {
                "kind": "gameJournalPath",
                "className": "gameJournalPhoneChoiceEntry",
                "editorPath": "",
                "fileEntryIndex": 1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v_diana/v_knows_about_diana"
              },
              "sendNotification": 1
            }
          }
        },
        {
          "key": "Quest:137:WolvenKit.RED4.Types.questConditionNodeDefinition:262",
          "id": 262,
          "type": "questConditionNodeDefinition",
          "label": "Facts Db Condition #262",
          "category": "condition",
          "x": 14417.8125,
          "y": -401.50000000000136,
          "inputs": [
            {
              "id": "1156",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1157",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "849",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "866",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "Equal",
                "factName": "pride_alt_gig_stealth_failed",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:138:WolvenKit.RED4.Types.questJournalNodeDefinition:263",
          "id": 263,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Wakako Goodluck",
          "category": "journal",
          "x": 13655.4375,
          "y": -487.00000000000136,
          "inputs": [
            {
              "id": "1161",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1162",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1167",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1168",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1169",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1170",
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
                "className": "gameJournalPhoneMessage",
                "editorPath": "",
                "fileEntryIndex": 1,
                "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/wakako_goodluck"
              },
              "sendNotification": 0,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:139:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:264",
          "id": 264,
          "type": "questPauseConditionNodeDefinition",
          "label": "Ui Condition #264",
          "category": "condition",
          "x": -16047.1875,
          "y": -233.49999999999955,
          "inputs": [
            {
              "id": "1178",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "690",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1179",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questUICondition",
              "type": {
                "kind": "questUIContextState_ConditionType",
                "active": 0,
                "state": "ModalPopup"
              }
            }
          }
        },
        {
          "key": "Quest:140:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:265",
          "id": 265,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #265",
          "category": "condition",
          "x": 10318.3125,
          "y": -401.50000000000114,
          "inputs": [
            {
              "id": "1186",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1110",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1117",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": 1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v_question/v_asks_project_lazarus"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:141:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:266",
          "id": 266,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #266",
          "category": "condition",
          "x": 12936.75,
          "y": -401.5000000000013,
          "inputs": [
            {
              "id": "1191",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1140",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1164",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": 1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v_diana/v_doesnt_knows_about_diana"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:142:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:267",
          "id": 267,
          "type": "questPauseConditionNodeDefinition",
          "label": "Journal Condition #267",
          "category": "condition",
          "x": 12955.75,
          "y": -221.50000000000125,
          "inputs": [
            {
              "id": "1196",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1150",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1166",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questJournalCondition",
              "type": {
                "kind": "questJournalEntryState_ConditionType",
                "inverted": 0,
                "path": {
                  "kind": "gameJournalPath",
                  "className": "gameJournalPhoneChoiceEntry",
                  "editorPath": "",
                  "fileEntryIndex": 1,
                  "realPath": "contacts/wakako_okada/wakako_and_v_gig_end_conversation/v_diana/v_knows_about_diana"
                },
                "state": "Succeeded"
              }
            }
          }
        },
        {
          "key": "Quest:143:WolvenKit.RED4.Types.questJournalNodeDefinition:268",
          "id": 268,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Read Wakako Message",
          "category": "journal",
          "x": -20895.0625,
          "y": -318.9999999999992,
          "inputs": [
            {
              "id": "1198",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "279",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1199",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1200",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1201",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "21",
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
                "fileEntryIndex": 1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/read_wakako_message"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:144:WolvenKit.RED4.Types.questJournalNodeDefinition:269",
          "id": 269,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Read Wakako Message",
          "category": "journal",
          "x": -15808.5,
          "y": -318.99999999999955,
          "inputs": [
            {
              "id": "1205",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1206",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1207",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1208",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1181",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "874",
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
                "fileEntryIndex": 1,
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/read_wakako_message"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        },
        {
          "key": "Quest:145:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:270",
          "id": 270,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #270",
          "category": "other",
          "x": 14169.125,
          "y": -416.50000000000136,
          "inputs": [
            {
              "id": "1212",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1172",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1159",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "lazarus_convo_done",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:146:WolvenKit.RED4.Types.questJournalNodeDefinition:271",
          "id": 271,
          "type": "questJournalNodeDefinition",
          "label": "Journal: Find Data",
          "category": "journal",
          "x": -6055.75,
          "y": -740.0000000000001,
          "inputs": [
            {
              "id": "1215",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "913",
              "name": "Active",
              "kind": "Input"
            },
            {
              "id": "1216",
              "name": "Failed",
              "kind": "Input"
            },
            {
              "id": "1217",
              "name": "Inactive",
              "kind": "Input"
            },
            {
              "id": "1218",
              "name": "Succeeded",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "241",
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
                "realPath": "quests/pride_alt_gig/pride_alt_gig_arasaka_estate/find_data"
              },
              "sendNotification": 1,
              "trackQuest": 1,
              "version": "Initial"
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "fromSocket": "5",
          "to": "Quest:74:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:171",
          "toSocket": "7"
        },
        {
          "from": "Quest:74:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:171",
          "fromSocket": "13",
          "to": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:1",
          "toSocket": "11"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:1",
          "fromSocket": "14",
          "to": "Quest:77:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:176",
          "toSocket": "16"
        },
        {
          "from": "Quest:143:WolvenKit.RED4.Types.questJournalNodeDefinition:268",
          "fromSocket": "21",
          "to": "Quest:2:WolvenKit.RED4.Types.questJournalNodeDefinition:17",
          "toSocket": "19"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questJournalNodeDefinition:17",
          "fromSocket": "25",
          "to": "Quest:4:WolvenKit.RED4.Types.questJournalNodeDefinition:22",
          "toSocket": "27"
        },
        {
          "from": "Quest:7:WolvenKit.RED4.Types.questJournalNodeDefinition:28",
          "fromSocket": "34",
          "to": "Quest:3:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "toSocket": "32"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "fromSocket": "38",
          "to": "Quest:21:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:83",
          "toSocket": "40"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "fromSocket": "38",
          "to": "Quest:20:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:82",
          "toSocket": "42"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questJournalNodeDefinition:18",
          "fromSocket": "38",
          "to": "Quest:19:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:81",
          "toSocket": "44"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questJournalNodeDefinition:22",
          "fromSocket": "52",
          "to": "Quest:69:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:156",
          "toSocket": "54"
        },
        {
          "from": "Quest:67:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:153",
          "fromSocket": "61",
          "to": "Quest:5:WolvenKit.RED4.Types.questJournalNodeDefinition:24",
          "toSocket": "59"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questJournalNodeDefinition:24",
          "fromSocket": "65",
          "to": "Quest:98:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:210",
          "toSocket": "67"
        },
        {
          "from": "Quest:68:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:154",
          "fromSocket": "74",
          "to": "Quest:6:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "toSocket": "72"
        },
        {
          "from": "Quest:6:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "fromSocket": "78",
          "to": "Quest:86:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:194",
          "toSocket": "80"
        },
        {
          "from": "Quest:6:WolvenKit.RED4.Types.questJournalNodeDefinition:25",
          "fromSocket": "78",
          "to": "Quest:99:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:211",
          "toSocket": "82"
        },
        {
          "from": "Quest:69:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:156",
          "fromSocket": "89",
          "to": "Quest:7:WolvenKit.RED4.Types.questJournalNodeDefinition:28",
          "toSocket": "87"
        },
        {
          "from": "Quest:35:WolvenKit.RED4.Types.questJournalNodeDefinition:105",
          "fromSocket": "99",
          "to": "Quest:8:WolvenKit.RED4.Types.questJournalNodeDefinition:46",
          "toSocket": "97"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questJournalNodeDefinition:46",
          "fromSocket": "103",
          "to": "Quest:119:WolvenKit.RED4.Types.questEventManagerNodeDefinition:236",
          "toSocket": "105"
        },
        {
          "from": "Quest:29:WolvenKit.RED4.Types.questJournalNodeDefinition:93",
          "fromSocket": "112",
          "to": "Quest:9:WolvenKit.RED4.Types.questJournalNodeDefinition:47",
          "toSocket": "110"
        },
        {
          "from": "Quest:9:WolvenKit.RED4.Types.questJournalNodeDefinition:47",
          "fromSocket": "116",
          "to": "Quest:11:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:55",
          "toSocket": "118"
        },
        {
          "from": "Quest:118:WolvenKit.RED4.Types.questItemManagerNodeDefinition:235",
          "fromSocket": "128",
          "to": "Quest:10:WolvenKit.RED4.Types.questJournalNodeDefinition:53",
          "toSocket": "126"
        },
        {
          "from": "Quest:10:WolvenKit.RED4.Types.questJournalNodeDefinition:53",
          "fromSocket": "129",
          "to": "Quest:64:WolvenKit.RED4.Types.questJournalNodeDefinition:149",
          "toSocket": "131"
        },
        {
          "from": "Quest:11:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:55",
          "fromSocket": "139",
          "to": "Quest:118:WolvenKit.RED4.Types.questItemManagerNodeDefinition:235",
          "toSocket": "141"
        },
        {
          "from": "Quest:44:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:120",
          "fromSocket": "146",
          "to": "Quest:12:WolvenKit.RED4.Types.questUIManagerNodeDefinition:58",
          "toSocket": "144"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questUIManagerNodeDefinition:58",
          "fromSocket": "147",
          "to": "Quest:13:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:59",
          "toSocket": "149"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:59",
          "fromSocket": "153",
          "to": "Quest:76:WolvenKit.RED4.Types.questEventManagerNodeDefinition:174",
          "toSocket": "155"
        },
        {
          "from": "Quest:45:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:124",
          "fromSocket": "163",
          "to": "Quest:14:WolvenKit.RED4.Types.questJournalNodeDefinition:73",
          "toSocket": "161"
        },
        {
          "from": "Quest:92:WolvenKit.RED4.Types.questJournalNodeDefinition:204",
          "fromSocket": "176",
          "to": "Quest:15:WolvenKit.RED4.Types.questJournalNodeDefinition:75",
          "toSocket": "174"
        },
        {
          "from": "Quest:15:WolvenKit.RED4.Types.questJournalNodeDefinition:75",
          "fromSocket": "177",
          "to": "Quest:53:WolvenKit.RED4.Types.questRewardManagerNodeDefinition:133",
          "toSocket": "179"
        },
        {
          "from": "Quest:19:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:81",
          "fromSocket": "186",
          "to": "Quest:16:WolvenKit.RED4.Types.questJournalNodeDefinition:77",
          "toSocket": "184"
        },
        {
          "from": "Quest:16:WolvenKit.RED4.Types.questJournalNodeDefinition:77",
          "fromSocket": "190",
          "to": "Quest:55:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:135",
          "toSocket": "192"
        },
        {
          "from": "Quest:20:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:82",
          "fromSocket": "199",
          "to": "Quest:17:WolvenKit.RED4.Types.questJournalNodeDefinition:78",
          "toSocket": "197"
        },
        {
          "from": "Quest:17:WolvenKit.RED4.Types.questJournalNodeDefinition:78",
          "fromSocket": "203",
          "to": "Quest:71:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:166",
          "toSocket": "205"
        },
        {
          "from": "Quest:21:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:83",
          "fromSocket": "212",
          "to": "Quest:18:WolvenKit.RED4.Types.questJournalNodeDefinition:79",
          "toSocket": "210"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questJournalNodeDefinition:79",
          "fromSocket": "216",
          "to": "Quest:72:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:167",
          "toSocket": "218"
        },
        {
          "from": "Quest:146:WolvenKit.RED4.Types.questJournalNodeDefinition:271",
          "fromSocket": "241",
          "to": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:85",
          "toSocket": "239"
        },
        {
          "from": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:85",
          "fromSocket": "242",
          "to": "Quest:35:WolvenKit.RED4.Types.questJournalNodeDefinition:105",
          "toSocket": "244"
        },
        {
          "from": "Quest:22:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:85",
          "fromSocket": "242",
          "to": "Quest:125:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:243",
          "toSocket": "246"
        },
        {
          "from": "Quest:120:WolvenKit.RED4.Types.questEventManagerNodeDefinition:237",
          "fromSocket": "254",
          "to": "Quest:23:WolvenKit.RED4.Types.questJournalNodeDefinition:86",
          "toSocket": "252"
        },
        {
          "from": "Quest:23:WolvenKit.RED4.Types.questJournalNodeDefinition:86",
          "fromSocket": "255",
          "to": "Quest:51:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:131",
          "toSocket": "257"
        },
        {
          "from": "Quest:124:WolvenKit.RED4.Types.questCheckpointNodeDefinition:242",
          "fromSocket": "265",
          "to": "Quest:24:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:87",
          "toSocket": "263"
        },
        {
          "from": "Quest:24:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:87",
          "fromSocket": "266",
          "to": "Quest:29:WolvenKit.RED4.Types.questJournalNodeDefinition:93",
          "toSocket": "268"
        },
        {
          "from": "Quest:123:WolvenKit.RED4.Types.questJournalNodeDefinition:241",
          "fromSocket": "273",
          "to": "Quest:25:WolvenKit.RED4.Types.questJournalNodeDefinition:88",
          "toSocket": "271"
        },
        {
          "from": "Quest:25:WolvenKit.RED4.Types.questJournalNodeDefinition:88",
          "fromSocket": "277",
          "to": "Quest:143:WolvenKit.RED4.Types.questJournalNodeDefinition:268",
          "toSocket": "279"
        },
        {
          "from": "Quest:42:WolvenKit.RED4.Types.questJournalNodeDefinition:117",
          "fromSocket": "286",
          "to": "Quest:26:WolvenKit.RED4.Types.questJournalNodeDefinition:89",
          "toSocket": "284"
        },
        {
          "from": "Quest:106:WolvenKit.RED4.Types.questJournalNodeDefinition:222",
          "fromSocket": "288",
          "to": "Quest:26:WolvenKit.RED4.Types.questJournalNodeDefinition:89",
          "toSocket": "284"
        },
        {
          "from": "Quest:26:WolvenKit.RED4.Types.questJournalNodeDefinition:89",
          "fromSocket": "289",
          "to": "Quest:43:WolvenKit.RED4.Types.questJournalNodeDefinition:119",
          "toSocket": "291"
        },
        {
          "from": "Quest:109:WolvenKit.RED4.Types.questJournalNodeDefinition:225",
          "fromSocket": "298",
          "to": "Quest:27:WolvenKit.RED4.Types.questJournalNodeDefinition:90",
          "toSocket": "296"
        },
        {
          "from": "Quest:27:WolvenKit.RED4.Types.questJournalNodeDefinition:90",
          "fromSocket": "302",
          "to": "Quest:40:WolvenKit.RED4.Types.questEventManagerNodeDefinition:115",
          "toSocket": "304"
        },
        {
          "from": "Quest:96:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:208",
          "fromSocket": "311",
          "to": "Quest:28:WolvenKit.RED4.Types.questJournalNodeDefinition:92",
          "toSocket": "309"
        },
        {
          "from": "Quest:28:WolvenKit.RED4.Types.questJournalNodeDefinition:92",
          "fromSocket": "315",
          "to": "Quest:124:WolvenKit.RED4.Types.questCheckpointNodeDefinition:242",
          "toSocket": "317"
        },
        {
          "from": "Quest:43:WolvenKit.RED4.Types.questJournalNodeDefinition:119",
          "fromSocket": "331",
          "to": "Quest:30:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:94",
          "toSocket": "329"
        },
        {
          "from": "Quest:30:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:94",
          "fromSocket": "332",
          "to": "Quest:36:WolvenKit.RED4.Types.questOutputNodeDefinition:109",
          "toSocket": "334"
        },
        {
          "from": "Quest:48:WolvenKit.RED4.Types.questJournalNodeDefinition:128",
          "fromSocket": "344",
          "to": "Quest:31:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:95",
          "toSocket": "342"
        },
        {
          "from": "Quest:31:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:95",
          "fromSocket": "345",
          "to": "Quest:45:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:124",
          "toSocket": "347"
        },
        {
          "from": "Quest:102:WolvenKit.RED4.Types.questCutControlNodeDefinition:218",
          "fromSocket": "354",
          "to": "Quest:32:WolvenKit.RED4.Types.questJournalNodeDefinition:99",
          "toSocket": "352"
        },
        {
          "from": "Quest:32:WolvenKit.RED4.Types.questJournalNodeDefinition:99",
          "fromSocket": "356",
          "to": "Quest:81:WolvenKit.RED4.Types.questJournalNodeDefinition:187",
          "toSocket": "358"
        },
        {
          "from": "Quest:105:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:221",
          "fromSocket": "368",
          "to": "Quest:33:WolvenKit.RED4.Types.questJournalNodeDefinition:100",
          "toSocket": "366"
        },
        {
          "from": "Quest:33:WolvenKit.RED4.Types.questJournalNodeDefinition:100",
          "fromSocket": "373",
          "to": "Quest:103:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:219",
          "toSocket": "375"
        },
        {
          "from": "Quest:105:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:221",
          "fromSocket": "368",
          "to": "Quest:34:WolvenKit.RED4.Types.questJournalNodeDefinition:101",
          "toSocket": "372"
        },
        {
          "from": "Quest:34:WolvenKit.RED4.Types.questJournalNodeDefinition:101",
          "fromSocket": "383",
          "to": "Quest:103:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:219",
          "toSocket": "385"
        },
        {
          "from": "Quest:82:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:190",
          "fromSocket": "401",
          "to": "Quest:37:WolvenKit.RED4.Types.questJournalNodeDefinition:110",
          "toSocket": "399"
        },
        {
          "from": "Quest:37:WolvenKit.RED4.Types.questJournalNodeDefinition:110",
          "fromSocket": "405",
          "to": "Quest:132:WolvenKit.RED4.Types.questJournalNodeDefinition:255",
          "toSocket": "407"
        },
        {
          "from": "Quest:84:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:192",
          "fromSocket": "416",
          "to": "Quest:38:WolvenKit.RED4.Types.questJournalNodeDefinition:111",
          "toSocket": "414"
        },
        {
          "from": "Quest:38:WolvenKit.RED4.Types.questJournalNodeDefinition:111",
          "fromSocket": "409",
          "to": "Quest:132:WolvenKit.RED4.Types.questJournalNodeDefinition:255",
          "toSocket": "407"
        },
        {
          "from": "Quest:65:WolvenKit.RED4.Types.questJournalNodeDefinition:150",
          "fromSocket": "428",
          "to": "Quest:39:WolvenKit.RED4.Types.questConditionNodeDefinition:112",
          "toSocket": "426"
        },
        {
          "from": "Quest:39:WolvenKit.RED4.Types.questConditionNodeDefinition:112",
          "fromSocket": "429",
          "to": "Quest:46:WolvenKit.RED4.Types.questJournalNodeDefinition:125",
          "toSocket": "431"
        },
        {
          "from": "Quest:39:WolvenKit.RED4.Types.questConditionNodeDefinition:112",
          "fromSocket": "432",
          "to": "Quest:47:WolvenKit.RED4.Types.questJournalNodeDefinition:126",
          "toSocket": "434"
        },
        {
          "from": "Quest:40:WolvenKit.RED4.Types.questEventManagerNodeDefinition:115",
          "fromSocket": "438",
          "to": "Quest:41:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:116",
          "toSocket": "440"
        },
        {
          "from": "Quest:41:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:116",
          "fromSocket": "445",
          "to": "Quest:42:WolvenKit.RED4.Types.questJournalNodeDefinition:117",
          "toSocket": "447"
        },
        {
          "from": "Quest:75:WolvenKit.RED4.Types.questEventManagerNodeDefinition:172",
          "fromSocket": "468",
          "to": "Quest:44:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:120",
          "toSocket": "466"
        },
        {
          "from": "Quest:46:WolvenKit.RED4.Types.questJournalNodeDefinition:125",
          "fromSocket": "477",
          "to": "Quest:49:WolvenKit.RED4.Types.questJournalNodeDefinition:129",
          "toSocket": "479"
        },
        {
          "from": "Quest:47:WolvenKit.RED4.Types.questJournalNodeDefinition:126",
          "fromSocket": "487",
          "to": "Quest:50:WolvenKit.RED4.Types.questJournalNodeDefinition:130",
          "toSocket": "489"
        },
        {
          "from": "Quest:105:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:221",
          "fromSocket": "368",
          "to": "Quest:48:WolvenKit.RED4.Types.questJournalNodeDefinition:128",
          "toSocket": "370"
        },
        {
          "from": "Quest:49:WolvenKit.RED4.Types.questJournalNodeDefinition:129",
          "fromSocket": "504",
          "to": "Quest:82:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:190",
          "toSocket": "506"
        },
        {
          "from": "Quest:50:WolvenKit.RED4.Types.questJournalNodeDefinition:130",
          "fromSocket": "514",
          "to": "Quest:84:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:192",
          "toSocket": "516"
        },
        {
          "from": "Quest:51:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:131",
          "fromSocket": "523",
          "to": "Quest:79:WolvenKit.RED4.Types.questJournalNodeDefinition:185",
          "toSocket": "525"
        },
        {
          "from": "Quest:79:WolvenKit.RED4.Types.questJournalNodeDefinition:185",
          "fromSocket": "530",
          "to": "Quest:52:WolvenKit.RED4.Types.questJournalNodeDefinition:132",
          "toSocket": "528"
        },
        {
          "from": "Quest:52:WolvenKit.RED4.Types.questJournalNodeDefinition:132",
          "fromSocket": "534",
          "to": "Quest:78:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:177",
          "toSocket": "536"
        },
        {
          "from": "Quest:53:WolvenKit.RED4.Types.questRewardManagerNodeDefinition:133",
          "fromSocket": "541",
          "to": "Quest:107:WolvenKit.RED4.Types.questJournalNodeDefinition:223",
          "toSocket": "543"
        },
        {
          "from": "Quest:94:WolvenKit.RED4.Types.questJournalNodeDefinition:206",
          "fromSocket": "549",
          "to": "Quest:54:WolvenKit.RED4.Types.questRewardManagerNodeDefinition:134",
          "toSocket": "547"
        },
        {
          "from": "Quest:54:WolvenKit.RED4.Types.questRewardManagerNodeDefinition:134",
          "fromSocket": "550",
          "to": "Quest:108:WolvenKit.RED4.Types.questJournalNodeDefinition:224",
          "toSocket": "552"
        },
        {
          "from": "Quest:55:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:135",
          "fromSocket": "556",
          "to": "Quest:70:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:162",
          "toSocket": "558"
        },
        {
          "from": "Quest:89:WolvenKit.RED4.Types.questJournalNodeDefinition:201",
          "fromSocket": "564",
          "to": "Quest:56:WolvenKit.RED4.Types.questJournalNodeDefinition:136",
          "toSocket": "562"
        },
        {
          "from": "Quest:56:WolvenKit.RED4.Types.questJournalNodeDefinition:136",
          "fromSocket": "568",
          "to": "Quest:83:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:191",
          "toSocket": "570"
        },
        {
          "from": "Quest:64:WolvenKit.RED4.Types.questJournalNodeDefinition:149",
          "fromSocket": "578",
          "to": "Quest:57:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:137",
          "toSocket": "576"
        },
        {
          "from": "Quest:57:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:137",
          "fromSocket": "579",
          "to": "Quest:65:WolvenKit.RED4.Types.questJournalNodeDefinition:150",
          "toSocket": "581"
        },
        {
          "from": "Quest:57:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:137",
          "fromSocket": "579",
          "to": "Quest:127:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:245",
          "toSocket": "583"
        },
        {
          "from": "Quest:83:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:191",
          "fromSocket": "588",
          "to": "Quest:58:WolvenKit.RED4.Types.questJournalNodeDefinition:139",
          "toSocket": "586"
        },
        {
          "from": "Quest:58:WolvenKit.RED4.Types.questJournalNodeDefinition:139",
          "fromSocket": "592",
          "to": "Quest:91:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:203",
          "toSocket": "594"
        },
        {
          "from": "Quest:98:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:210",
          "fromSocket": "601",
          "to": "Quest:59:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:140",
          "toSocket": "599"
        },
        {
          "from": "Quest:59:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:140",
          "fromSocket": "604",
          "to": "Quest:60:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:141",
          "toSocket": "606"
        },
        {
          "from": "Quest:61:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:142",
          "fromSocket": "608",
          "to": "Quest:60:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:141",
          "toSocket": "606"
        },
        {
          "from": "Quest:60:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:141",
          "fromSocket": "617",
          "to": "Quest:62:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:143",
          "toSocket": "619"
        },
        {
          "from": "Quest:60:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:141",
          "fromSocket": "617",
          "to": "Quest:61:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:142",
          "toSocket": "621"
        },
        {
          "from": "Quest:61:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:142",
          "fromSocket": "608",
          "to": "Quest:63:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:144",
          "toSocket": "610"
        },
        {
          "from": "Quest:73:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:170",
          "fromSocket": "657",
          "to": "Quest:66:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:152",
          "toSocket": "655"
        },
        {
          "from": "Quest:66:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:152",
          "fromSocket": "662",
          "to": "Quest:104:WolvenKit.RED4.Types.questJournalNodeDefinition:220",
          "toSocket": "664"
        },
        {
          "from": "Quest:73:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:170",
          "fromSocket": "657",
          "to": "Quest:67:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:153",
          "toSocket": "659"
        },
        {
          "from": "Quest:73:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:170",
          "fromSocket": "657",
          "to": "Quest:68:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:154",
          "toSocket": "661"
        },
        {
          "from": "Quest:71:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:166",
          "fromSocket": "684",
          "to": "Quest:70:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:162",
          "toSocket": "682"
        },
        {
          "from": "Quest:72:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:167",
          "fromSocket": "687",
          "to": "Quest:70:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:162",
          "toSocket": "685"
        },
        {
          "from": "Quest:70:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:162",
          "fromSocket": "688",
          "to": "Quest:139:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:264",
          "toSocket": "690"
        },
        {
          "from": "Quest:97:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:209",
          "fromSocket": "701",
          "to": "Quest:73:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:170",
          "toSocket": "699"
        },
        {
          "from": "Quest:119:WolvenKit.RED4.Types.questEventManagerNodeDefinition:236",
          "fromSocket": "711",
          "to": "Quest:75:WolvenKit.RED4.Types.questEventManagerNodeDefinition:172",
          "toSocket": "709"
        },
        {
          "from": "Quest:76:WolvenKit.RED4.Types.questEventManagerNodeDefinition:174",
          "fromSocket": "715",
          "to": "Quest:120:WolvenKit.RED4.Types.questEventManagerNodeDefinition:237",
          "toSocket": "717"
        },
        {
          "from": "Quest:77:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:176",
          "fromSocket": "722",
          "to": "Quest:123:WolvenKit.RED4.Types.questJournalNodeDefinition:241",
          "toSocket": "724"
        },
        {
          "from": "Quest:78:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:177",
          "fromSocket": "730",
          "to": "Quest:80:WolvenKit.RED4.Types.questJournalNodeDefinition:186",
          "toSocket": "732"
        },
        {
          "from": "Quest:80:WolvenKit.RED4.Types.questJournalNodeDefinition:186",
          "fromSocket": "745",
          "to": "Quest:96:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:208",
          "toSocket": "747"
        },
        {
          "from": "Quest:81:WolvenKit.RED4.Types.questJournalNodeDefinition:187",
          "fromSocket": "755",
          "to": "Quest:89:WolvenKit.RED4.Types.questJournalNodeDefinition:201",
          "toSocket": "757"
        },
        {
          "from": "Quest:90:WolvenKit.RED4.Types.questJournalNodeDefinition:202",
          "fromSocket": "779",
          "to": "Quest:85:WolvenKit.RED4.Types.questJournalNodeDefinition:193",
          "toSocket": "777"
        },
        {
          "from": "Quest:85:WolvenKit.RED4.Types.questJournalNodeDefinition:193",
          "fromSocket": "783",
          "to": "Quest:88:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:199",
          "toSocket": "785"
        },
        {
          "from": "Quest:102:WolvenKit.RED4.Types.questCutControlNodeDefinition:218",
          "fromSocket": "792",
          "to": "Quest:86:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:194",
          "toSocket": "790"
        },
        {
          "from": "Quest:86:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:194",
          "fromSocket": "793",
          "to": "Quest:101:WolvenKit.RED4.Types.questCutControlNodeDefinition:217",
          "toSocket": "795"
        },
        {
          "from": "Quest:88:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:199",
          "fromSocket": "803",
          "to": "Quest:87:WolvenKit.RED4.Types.questJournalNodeDefinition:195",
          "toSocket": "801"
        },
        {
          "from": "Quest:87:WolvenKit.RED4.Types.questJournalNodeDefinition:195",
          "fromSocket": "804",
          "to": "Quest:122:WolvenKit.RED4.Types.questJournalNodeDefinition:240",
          "toSocket": "806"
        },
        {
          "from": "Quest:91:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:203",
          "fromSocket": "826",
          "to": "Quest:90:WolvenKit.RED4.Types.questJournalNodeDefinition:202",
          "toSocket": "824"
        },
        {
          "from": "Quest:93:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:205",
          "fromSocket": "840",
          "to": "Quest:92:WolvenKit.RED4.Types.questJournalNodeDefinition:204",
          "toSocket": "838"
        },
        {
          "from": "Quest:137:WolvenKit.RED4.Types.questConditionNodeDefinition:262",
          "fromSocket": "849",
          "to": "Quest:93:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:205",
          "toSocket": "847"
        },
        {
          "from": "Quest:95:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:207",
          "fromSocket": "857",
          "to": "Quest:94:WolvenKit.RED4.Types.questJournalNodeDefinition:206",
          "toSocket": "855"
        },
        {
          "from": "Quest:137:WolvenKit.RED4.Types.questConditionNodeDefinition:262",
          "fromSocket": "866",
          "to": "Quest:95:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:207",
          "toSocket": "864"
        },
        {
          "from": "Quest:144:WolvenKit.RED4.Types.questJournalNodeDefinition:269",
          "fromSocket": "874",
          "to": "Quest:97:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:209",
          "toSocket": "872"
        },
        {
          "from": "Quest:104:WolvenKit.RED4.Types.questJournalNodeDefinition:220",
          "fromSocket": "880",
          "to": "Quest:98:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:210",
          "toSocket": "878"
        },
        {
          "from": "Quest:98:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:210",
          "fromSocket": "601",
          "to": "Quest:105:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:221",
          "toSocket": "603"
        },
        {
          "from": "Quest:101:WolvenKit.RED4.Types.questCutControlNodeDefinition:217",
          "fromSocket": "885",
          "to": "Quest:99:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:211",
          "toSocket": "883"
        },
        {
          "from": "Quest:99:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:211",
          "fromSocket": "886",
          "to": "Quest:102:WolvenKit.RED4.Types.questCutControlNodeDefinition:218",
          "toSocket": "888"
        },
        {
          "from": "Quest:101:WolvenKit.RED4.Types.questCutControlNodeDefinition:217",
          "fromSocket": "896",
          "to": "Quest:100:WolvenKit.RED4.Types.questJournalNodeDefinition:216",
          "toSocket": "894"
        },
        {
          "from": "Quest:100:WolvenKit.RED4.Types.questJournalNodeDefinition:216",
          "fromSocket": "897",
          "to": "Quest:121:WolvenKit.RED4.Types.questJournalNodeDefinition:239",
          "toSocket": "899"
        },
        {
          "from": "Quest:122:WolvenKit.RED4.Types.questJournalNodeDefinition:240",
          "fromSocket": "910",
          "to": "Quest:103:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:219",
          "toSocket": "908"
        },
        {
          "from": "Quest:103:WolvenKit.RED4.Types.questLogicalXorNodeDefinition:219",
          "fromSocket": "911",
          "to": "Quest:146:WolvenKit.RED4.Types.questJournalNodeDefinition:271",
          "toSocket": "913"
        },
        {
          "from": "Quest:117:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:234",
          "fromSocket": "933",
          "to": "Quest:106:WolvenKit.RED4.Types.questJournalNodeDefinition:222",
          "toSocket": "931"
        },
        {
          "from": "Quest:107:WolvenKit.RED4.Types.questJournalNodeDefinition:223",
          "fromSocket": "941",
          "to": "Quest:111:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:227",
          "toSocket": "943"
        },
        {
          "from": "Quest:108:WolvenKit.RED4.Types.questJournalNodeDefinition:224",
          "fromSocket": "951",
          "to": "Quest:115:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:231",
          "toSocket": "953"
        },
        {
          "from": "Quest:116:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:233",
          "fromSocket": "963",
          "to": "Quest:109:WolvenKit.RED4.Types.questJournalNodeDefinition:225",
          "toSocket": "961"
        },
        {
          "from": "Quest:111:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:227",
          "fromSocket": "971",
          "to": "Quest:110:WolvenKit.RED4.Types.questEventManagerNodeDefinition:226",
          "toSocket": "969"
        },
        {
          "from": "Quest:110:WolvenKit.RED4.Types.questEventManagerNodeDefinition:226",
          "fromSocket": "972",
          "to": "Quest:112:WolvenKit.RED4.Types.questEventManagerNodeDefinition:228",
          "toSocket": "974"
        },
        {
          "from": "Quest:112:WolvenKit.RED4.Types.questEventManagerNodeDefinition:228",
          "fromSocket": "982",
          "to": "Quest:116:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:233",
          "toSocket": "984"
        },
        {
          "from": "Quest:115:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:231",
          "fromSocket": "990",
          "to": "Quest:113:WolvenKit.RED4.Types.questEventManagerNodeDefinition:229",
          "toSocket": "988"
        },
        {
          "from": "Quest:113:WolvenKit.RED4.Types.questEventManagerNodeDefinition:229",
          "fromSocket": "991",
          "to": "Quest:114:WolvenKit.RED4.Types.questEventManagerNodeDefinition:230",
          "toSocket": "993"
        },
        {
          "from": "Quest:114:WolvenKit.RED4.Types.questEventManagerNodeDefinition:230",
          "fromSocket": "997",
          "to": "Quest:117:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:234",
          "toSocket": "999"
        },
        {
          "from": "Quest:121:WolvenKit.RED4.Types.questJournalNodeDefinition:239",
          "fromSocket": "915",
          "to": "Quest:146:WolvenKit.RED4.Types.questJournalNodeDefinition:271",
          "toSocket": "913"
        },
        {
          "from": "Quest:125:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:243",
          "fromSocket": "1047",
          "to": "Quest:126:WolvenKit.RED4.Types.questJournalNodeDefinition:244",
          "toSocket": "1049"
        },
        {
          "from": "Quest:126:WolvenKit.RED4.Types.questJournalNodeDefinition:244",
          "fromSocket": "1055",
          "to": "Quest:129:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:247",
          "toSocket": "1057"
        },
        {
          "from": "Quest:127:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:245",
          "fromSocket": "1064",
          "to": "Quest:128:WolvenKit.RED4.Types.questJournalNodeDefinition:246",
          "toSocket": "1066"
        },
        {
          "from": "Quest:129:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:247",
          "fromSocket": "1079",
          "to": "Quest:130:WolvenKit.RED4.Types.questJournalNodeDefinition:248",
          "toSocket": "1081"
        },
        {
          "from": "Quest:134:WolvenKit.RED4.Types.questJournalNodeDefinition:258",
          "fromSocket": "1096",
          "to": "Quest:131:WolvenKit.RED4.Types.questConditionNodeDefinition:249",
          "toSocket": "1094"
        },
        {
          "from": "Quest:131:WolvenKit.RED4.Types.questConditionNodeDefinition:249",
          "fromSocket": "1097",
          "to": "Quest:135:WolvenKit.RED4.Types.questJournalNodeDefinition:260",
          "toSocket": "1099"
        },
        {
          "from": "Quest:131:WolvenKit.RED4.Types.questConditionNodeDefinition:249",
          "fromSocket": "1100",
          "to": "Quest:136:WolvenKit.RED4.Types.questJournalNodeDefinition:261",
          "toSocket": "1102"
        },
        {
          "from": "Quest:132:WolvenKit.RED4.Types.questJournalNodeDefinition:255",
          "fromSocket": "1108",
          "to": "Quest:140:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:265",
          "toSocket": "1110"
        },
        {
          "from": "Quest:140:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:265",
          "fromSocket": "1117",
          "to": "Quest:133:WolvenKit.RED4.Types.questJournalNodeDefinition:256",
          "toSocket": "1115"
        },
        {
          "from": "Quest:133:WolvenKit.RED4.Types.questJournalNodeDefinition:256",
          "fromSocket": "1121",
          "to": "Quest:134:WolvenKit.RED4.Types.questJournalNodeDefinition:258",
          "toSocket": "1123"
        },
        {
          "from": "Quest:135:WolvenKit.RED4.Types.questJournalNodeDefinition:260",
          "fromSocket": "1138",
          "to": "Quest:141:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:266",
          "toSocket": "1140"
        },
        {
          "from": "Quest:136:WolvenKit.RED4.Types.questJournalNodeDefinition:261",
          "fromSocket": "1148",
          "to": "Quest:142:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:267",
          "toSocket": "1150"
        },
        {
          "from": "Quest:145:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:270",
          "fromSocket": "1159",
          "to": "Quest:137:WolvenKit.RED4.Types.questConditionNodeDefinition:262",
          "toSocket": "1157"
        },
        {
          "from": "Quest:141:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:266",
          "fromSocket": "1164",
          "to": "Quest:138:WolvenKit.RED4.Types.questJournalNodeDefinition:263",
          "toSocket": "1162"
        },
        {
          "from": "Quest:142:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:267",
          "fromSocket": "1166",
          "to": "Quest:138:WolvenKit.RED4.Types.questJournalNodeDefinition:263",
          "toSocket": "1162"
        },
        {
          "from": "Quest:138:WolvenKit.RED4.Types.questJournalNodeDefinition:263",
          "fromSocket": "1170",
          "to": "Quest:145:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:270",
          "toSocket": "1172"
        },
        {
          "from": "Quest:139:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:264",
          "fromSocket": "1179",
          "to": "Quest:144:WolvenKit.RED4.Types.questJournalNodeDefinition:269",
          "toSocket": "1181"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2",
      "label": "Inline Phase #2",
      "resource": "mod/quest/phases/gig/pride_alt_gig_combat.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "id": 0,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -4177.0,
          "y": -528.9999999999998,
          "inputs": [
            {
              "id": "14",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "15",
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
          "x": 3602.5,
          "y": -87.00000000000023,
          "inputs": [
            {
              "id": "19",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "20",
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
          "key": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:10",
          "id": 10,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #10",
          "category": "condition",
          "x": -3946.0,
          "y": -536.4999999999998,
          "inputs": [
            {
              "id": "26",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "17",
              "name": "In",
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
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "factName": "pride_gig_active",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:11",
          "id": 11,
          "type": "questSpawnManagerNodeDefinition",
          "label": "Spawn Manager #11",
          "category": "other",
          "x": 1335.0,
          "y": -117.00000000000011,
          "inputs": [
            {
              "id": "34",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "35",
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
            "actions": [
              {
                "kind": "questSpawnManagerNodeActionEntry",
                "type": {
                  "kind": "questCommunityTemplate_NodeType",
                  "action": "Activate",
                  "communityEntryName": "None",
                  "communityEntryPhaseName": "None",
                  "spawnerReference": "#arasaka_estate_gig_enemies_general"
                }
              }
            ]
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:13",
          "id": 13,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #13",
          "category": "other",
          "x": 2374.0,
          "y": 265.4999999999998,
          "inputs": [
            {
              "id": "42",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "43",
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
              "kind": "questSetVar_NodeType",
              "factName": "pride_alt_gig_combat_ready",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:20",
          "id": 20,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #20",
          "category": "condition",
          "x": 2723.0,
          "y": -79.50000000000023,
          "inputs": [
            {
              "id": "67",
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
              "id": "68",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "factName": "pride_alt_gig_done",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:6:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:31",
          "id": 31,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #31",
          "category": "other",
          "x": 3155.5,
          "y": 460.49999999999966,
          "inputs": [
            {
              "id": "72",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "73",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "76",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_alt_gig_stealth_failed",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:7:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:32",
          "id": 32,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #32",
          "category": "other",
          "x": 3598.5,
          "y": 460.49999999999966,
          "inputs": [
            {
              "id": "81",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "78",
              "name": "In",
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
              "kind": "questSetVar_NodeType",
              "factName": "pride_alt_gig_combat_started",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:8:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:40",
          "id": 40,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #40",
          "category": "condition",
          "x": 2621.0,
          "y": 100.49999999999977,
          "inputs": [
            {
              "id": "87",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "58",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "88",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": null,
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 1
              }
            }
          }
        },
        {
          "key": "Quest:9:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:41",
          "id": 41,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #41",
          "category": "other",
          "x": 3948.0,
          "y": 55.49999999999966,
          "inputs": [
            {
              "id": "92",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "93",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "96",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_alt_gig_enemies_defeated",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:10:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:50",
          "id": 50,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #50",
          "category": "condition",
          "x": 2656.0,
          "y": 280.4999999999998,
          "inputs": [
            {
              "id": "102",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "60",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "103",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:11:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:51",
          "id": 51,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #51",
          "category": "other",
          "x": 3954.0,
          "y": 265.49999999999966,
          "inputs": [
            {
              "id": "107",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "108",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "111",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_alt_gig_enemies_killed",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:12:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:55",
          "id": 55,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #55",
          "category": "world",
          "x": -2820.5,
          "y": -139.4999999999999,
          "inputs": [
            {
              "id": "114",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "115",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "120",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_001",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:13:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:56",
          "id": 56,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #56",
          "category": "world",
          "x": -2194.5,
          "y": -139.4999999999999,
          "inputs": [
            {
              "id": "125",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "122",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "126",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_002",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:14:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:57",
          "id": 57,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #57",
          "category": "world",
          "x": -1595.0,
          "y": -124.5,
          "inputs": [
            {
              "id": "131",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "128",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "132",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_003",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:15:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:58",
          "id": 58,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #58",
          "category": "world",
          "x": -1302.0,
          "y": -124.5,
          "inputs": [
            {
              "id": "137",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "134",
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
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_004",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:16:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:59",
          "id": 59,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #59",
          "category": "world",
          "x": -1009.0,
          "y": -124.5,
          "inputs": [
            {
              "id": "143",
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
              "id": "144",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_005",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:17:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:60",
          "id": 60,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #60",
          "category": "world",
          "x": -716.0,
          "y": -124.5,
          "inputs": [
            {
              "id": "149",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "146",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "150",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_006",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:18:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:61",
          "id": 61,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #61",
          "category": "world",
          "x": -423.0,
          "y": -124.5,
          "inputs": [
            {
              "id": "155",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "152",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "156",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_007",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:19:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:62",
          "id": 62,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #62",
          "category": "world",
          "x": -130.0,
          "y": -124.5,
          "inputs": [
            {
              "id": "161",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "158",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "162",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_008",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:20:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:63",
          "id": 63,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #63",
          "category": "world",
          "x": 163.0,
          "y": -124.50000000000011,
          "inputs": [
            {
              "id": "167",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "164",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "168",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_009",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:21:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:64",
          "id": 64,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #64",
          "category": "world",
          "x": 456.0,
          "y": -124.50000000000011,
          "inputs": [
            {
              "id": "173",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "170",
              "name": "In",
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
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_010",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:22:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:65",
          "id": 65,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #65",
          "category": "world",
          "x": 749.0,
          "y": -124.50000000000011,
          "inputs": [
            {
              "id": "179",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "176",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "180",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_011",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:23:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:66",
          "id": 66,
          "type": "questWorldDataManagerNodeDefinition",
          "label": "Show World Node Node Type #66",
          "category": "world",
          "x": 1042.0,
          "y": -124.50000000000011,
          "inputs": [
            {
              "id": "185",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "182",
              "name": "In",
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
              "kind": "questShowWorldNode_NodeType",
              "componentName": "None",
              "isPlayer": 0,
              "objectRef": "#q113_dvc_arasaka_estate_camera_012",
              "show": 0
            }
          }
        },
        {
          "key": "Quest:24:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:68",
          "id": 68,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #68",
          "category": "condition",
          "x": -3518.0,
          "y": -551.4999999999999,
          "inputs": [
            {
              "id": "192",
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
              "id": "193",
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
                  "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_data_download",
                  "type": "IsInside"
                },
                {
                  "kind": "questTimeCondition",
                  "type": {
                    "kind": "questRealtimeDelay_ConditionType",
                    "hours": 0,
                    "miliseconds": 0,
                    "minutes": 0,
                    "seconds": 3
                  }
                }
              ],
              "operation": "AND"
            }
          }
        },
        {
          "key": "Quest:25:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:70",
          "id": 70,
          "type": "questSpawnManagerNodeDefinition",
          "label": "Spawn Manager #70",
          "category": "other",
          "x": 2018.0,
          "y": -117.00000000000023,
          "inputs": [
            {
              "id": "198",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "199",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "45",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "actions": [
              {
                "kind": "questSpawnManagerNodeActionEntry",
                "type": {
                  "kind": "questCommunityTemplate_NodeType",
                  "action": "Activate",
                  "communityEntryName": "None",
                  "communityEntryPhaseName": "None",
                  "spawnerReference": "#arasaka_estate_gig_enemies_netrunner"
                }
              }
            ]
          }
        },
        {
          "key": "Quest:26:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:71",
          "id": 71,
          "type": "questSpawnManagerNodeDefinition",
          "label": "Spawn Manager #71",
          "category": "other",
          "x": 1680.0,
          "y": -117.00000000000011,
          "inputs": [
            {
              "id": "204",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "40",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "201",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "actions": [
              {
                "kind": "questSpawnManagerNodeActionEntry",
                "type": {
                  "kind": "questCommunityTemplate_NodeType",
                  "action": "Activate",
                  "communityEntryName": "None",
                  "communityEntryPhaseName": "None",
                  "spawnerReference": "#arasaka_estate_gig_enemies_sniper"
                }
              }
            ]
          }
        },
        {
          "key": "Quest:27:WolvenKit.RED4.Types.questPhaseNodeDefinition:104",
          "id": 104,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #104",
          "category": "phase",
          "x": 2407.0,
          "y": 85.49999999999977,
          "inputs": [
            {
              "id": "291",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "53",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [],
          "properties": {
            "phaseInstancePrefabs": [],
            "phaseResource": {
              "DepotPath": "0",
              "Flags": "Soft"
            },
            "saveLock": 0,
            "unfreezingTriggerNodeRef": "0"
          },
          "child": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2.104"
        },
        {
          "key": "Quest:28:WolvenKit.RED4.Types.questPhaseNodeDefinition:107",
          "id": 107,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #107",
          "category": "phase",
          "x": 2407.0,
          "y": -94.50000000000023,
          "inputs": [
            {
              "id": "737",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "51",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [],
          "properties": {
            "phaseInstancePrefabs": [],
            "phaseResource": {
              "DepotPath": "0",
              "Flags": "Soft"
            },
            "saveLock": 0,
            "unfreezingTriggerNodeRef": "0"
          },
          "child": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2.107"
        },
        {
          "key": "Quest:29:WolvenKit.RED4.Types.questPhaseNodeDefinition:127",
          "id": 127,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #127",
          "category": "phase",
          "x": 2407.0,
          "y": -274.5000000000002,
          "inputs": [
            {
              "id": "850",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "49",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [],
          "properties": {
            "phaseInstancePrefabs": [],
            "phaseResource": {
              "DepotPath": "0",
              "Flags": "Soft"
            },
            "saveLock": 0,
            "unfreezingTriggerNodeRef": "0"
          },
          "child": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2.127"
        },
        {
          "key": "Quest:30:WolvenKit.RED4.Types.questPhaseNodeDefinition:138",
          "id": 138,
          "type": "questPhaseNodeDefinition",
          "label": "Phase #138",
          "category": "phase",
          "x": 2407.0,
          "y": -454.5000000000002,
          "inputs": [
            {
              "id": "1156",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "47",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [],
          "properties": {
            "phaseInstancePrefabs": [],
            "phaseResource": {
              "DepotPath": "0",
              "Flags": "Soft"
            },
            "saveLock": 0,
            "unfreezingTriggerNodeRef": "0"
          },
          "child": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2.138"
        },
        {
          "key": "Quest:31:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:149",
          "id": 149,
          "type": "questInteractiveObjectManagerNodeDefinition",
          "label": "Device Manager Node Type #149",
          "category": "other",
          "x": -2847.0,
          "y": -589.4999999999999,
          "inputs": [
            {
              "id": "1158",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "195",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1159",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questDeviceManager_NodeType",
              "params": [
                {
                  "kind": "questDeviceManager_NodeTypeParams",
                  "actionProperties": [],
                  "deviceAction": "ForceClose",
                  "deviceControllerClass": "WindowControllerPS",
                  "entityRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [],
                    "reference": "0",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "objectRef": "#arasaka_estate_tunnel_computer_room_hatch",
                  "slotName": "None"
                },
                {
                  "kind": "questDeviceManager_NodeTypeParams",
                  "actionProperties": [],
                  "deviceAction": "ForceLock",
                  "deviceControllerClass": "WindowControllerPS",
                  "entityRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [],
                    "reference": "0",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "objectRef": "#arasaka_estate_tunnel_computer_room_hatch",
                  "slotName": "None"
                },
                {
                  "kind": "questDeviceManager_NodeTypeParams",
                  "actionProperties": [],
                  "deviceAction": "ForceUnpower",
                  "deviceControllerClass": "WindowControllerPS",
                  "entityRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [],
                    "reference": "0",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "objectRef": "#arasaka_estate_tunnel_computer_room_hatch",
                  "slotName": "None"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:32:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:150",
          "id": 150,
          "type": "questSpawnManagerNodeDefinition",
          "label": "Spawn Manager #150",
          "category": "other",
          "x": -3709.0,
          "y": -341.99999999999983,
          "inputs": [
            {
              "id": "1166",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "31",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "117",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "actions": [
              {
                "kind": "questSpawnManagerNodeActionEntry",
                "type": {
                  "kind": "questCommunityTemplate_NodeType",
                  "action": "Deactivate",
                  "communityEntryName": "None",
                  "communityEntryPhaseName": "None",
                  "spawnerReference": "$/03_night_city/c_westbrook/north_oaks/nok_ce_prefab6KY3PBY/ce_wbr_nok_01_24h/ce_wbr_nok_01_openworld_prefabDOH36HA/ce_hard_com"
                }
              }
            ]
          }
        },
        {
          "key": "Quest:33:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:153",
          "id": 153,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #153",
          "category": "condition",
          "x": 2634.0,
          "y": 460.4999999999999,
          "inputs": [
            {
              "id": "1172",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "62",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "75",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questLogicalCondition",
              "conditions": [
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterCombat_ConditionType",
                    "inverted": 0,
                    "isPlayer": 1,
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [],
                      "reference": "0",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    }
                  }
                },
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
                  "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
                  "type": "IsInside"
                }
              ],
              "operation": "AND"
            }
          }
        },
        {
          "key": "Quest:34:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:154",
          "id": 154,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #154",
          "category": "condition",
          "x": 3062.0,
          "y": 100.49999999999977,
          "inputs": [
            {
              "id": "1176",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "90",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1177",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": null,
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "#arasaka_estate_gig_enemies_sniper",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 1
              }
            }
          }
        },
        {
          "key": "Quest:35:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:155",
          "id": 155,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #155",
          "category": "condition",
          "x": 3496.0,
          "y": 77.49999999999966,
          "inputs": [
            {
              "id": "1183",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1179",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "95",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": null,
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "#arasaka_estate_gig_enemies_netrunner",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 1
              }
            }
          }
        },
        {
          "key": "Quest:36:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:156",
          "id": 156,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #156",
          "category": "condition",
          "x": 3097.0,
          "y": 280.4999999999998,
          "inputs": [
            {
              "id": "1188",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "105",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1189",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "#arasaka_estate_gig_enemies_sniper",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:37:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:157",
          "id": 157,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #157",
          "category": "condition",
          "x": 3531.0,
          "y": 280.49999999999966,
          "inputs": [
            {
              "id": "1196",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1191",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "110",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "#arasaka_estate_gig_enemies_netrunner",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:38:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:158",
          "id": 158,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #158",
          "category": "other",
          "x": 3155.5,
          "y": -109.50000000000023,
          "inputs": [
            {
              "id": "1198",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "70",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "22",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_alt_gig_combat_ready",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:39:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:159",
          "id": 159,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #159",
          "category": "other",
          "x": -1578.5,
          "y": -548.5,
          "inputs": [
            {
              "id": "1201",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1202",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1205",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_debug_vanilla_deactivate",
              "setExactValue": 1,
              "value": 2
            }
          }
        },
        {
          "key": "Quest:40:WolvenKit.RED4.Types.questConditionNodeDefinition:160",
          "id": 160,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #160",
          "category": "condition",
          "x": -2501.0,
          "y": -319.4999999999999,
          "inputs": [
            {
              "id": "1211",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1212",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1204",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "1215",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterSpawned_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "Equal",
                  "count": 0,
                  "entireCommunity": 1
                },
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [],
                  "reference": "$/03_night_city/c_westbrook/north_oaks/nok_ce_prefab6KY3PBY/ce_wbr_nok_01_24h/ce_wbr_nok_01_openworld_prefabDOH36HA/ce_hard_com",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                }
              }
            }
          }
        },
        {
          "key": "Quest:41:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:161",
          "id": 161,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #161",
          "category": "condition",
          "x": -2792.5,
          "y": -319.4999999999999,
          "inputs": [
            {
              "id": "1221",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "119",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1214",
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
          "key": "Quest:42:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:162",
          "id": 162,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #162",
          "category": "other",
          "x": -1576.5,
          "y": -334.49999999999994,
          "inputs": [
            {
              "id": "1223",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1217",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1224",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_debug_vanilla_deactivate",
              "setExactValue": 1,
              "value": 1
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "fromSocket": "15",
          "to": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:10",
          "toSocket": "17"
        },
        {
          "from": "Quest:38:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:158",
          "fromSocket": "22",
          "to": "Quest:1:WolvenKit.RED4.Types.questOutputNodeDefinition:1",
          "toSocket": "20"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:10",
          "fromSocket": "27",
          "to": "Quest:24:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:68",
          "toSocket": "29"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:10",
          "fromSocket": "27",
          "to": "Quest:32:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:150",
          "toSocket": "31"
        },
        {
          "from": "Quest:23:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:66",
          "fromSocket": "37",
          "to": "Quest:3:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:11",
          "toSocket": "35"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:11",
          "fromSocket": "38",
          "to": "Quest:26:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:71",
          "toSocket": "40"
        },
        {
          "from": "Quest:25:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:70",
          "fromSocket": "45",
          "to": "Quest:4:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:13",
          "toSocket": "43"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:13",
          "fromSocket": "54",
          "to": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:20",
          "toSocket": "56"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:13",
          "fromSocket": "54",
          "to": "Quest:8:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:40",
          "toSocket": "58"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:13",
          "fromSocket": "54",
          "to": "Quest:10:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:50",
          "toSocket": "60"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:13",
          "fromSocket": "54",
          "to": "Quest:33:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:153",
          "toSocket": "62"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:20",
          "fromSocket": "68",
          "to": "Quest:38:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:158",
          "toSocket": "70"
        },
        {
          "from": "Quest:33:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:153",
          "fromSocket": "75",
          "to": "Quest:6:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:31",
          "toSocket": "73"
        },
        {
          "from": "Quest:6:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:31",
          "fromSocket": "76",
          "to": "Quest:7:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:32",
          "toSocket": "78"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:40",
          "fromSocket": "88",
          "to": "Quest:34:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:154",
          "toSocket": "90"
        },
        {
          "from": "Quest:35:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:155",
          "fromSocket": "95",
          "to": "Quest:9:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:41",
          "toSocket": "93"
        },
        {
          "from": "Quest:10:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:50",
          "fromSocket": "103",
          "to": "Quest:36:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:156",
          "toSocket": "105"
        },
        {
          "from": "Quest:37:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:157",
          "fromSocket": "110",
          "to": "Quest:11:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:51",
          "toSocket": "108"
        },
        {
          "from": "Quest:32:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:150",
          "fromSocket": "117",
          "to": "Quest:12:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:55",
          "toSocket": "115"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:55",
          "fromSocket": "120",
          "to": "Quest:13:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:56",
          "toSocket": "122"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:56",
          "fromSocket": "126",
          "to": "Quest:14:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:57",
          "toSocket": "128"
        },
        {
          "from": "Quest:14:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:57",
          "fromSocket": "132",
          "to": "Quest:15:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:58",
          "toSocket": "134"
        },
        {
          "from": "Quest:15:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:58",
          "fromSocket": "138",
          "to": "Quest:16:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:59",
          "toSocket": "140"
        },
        {
          "from": "Quest:16:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:59",
          "fromSocket": "144",
          "to": "Quest:17:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:60",
          "toSocket": "146"
        },
        {
          "from": "Quest:17:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:60",
          "fromSocket": "150",
          "to": "Quest:18:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:61",
          "toSocket": "152"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:61",
          "fromSocket": "156",
          "to": "Quest:19:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:62",
          "toSocket": "158"
        },
        {
          "from": "Quest:19:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:62",
          "fromSocket": "162",
          "to": "Quest:20:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:63",
          "toSocket": "164"
        },
        {
          "from": "Quest:20:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:63",
          "fromSocket": "168",
          "to": "Quest:21:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:64",
          "toSocket": "170"
        },
        {
          "from": "Quest:21:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:64",
          "fromSocket": "174",
          "to": "Quest:22:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:65",
          "toSocket": "176"
        },
        {
          "from": "Quest:22:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:65",
          "fromSocket": "180",
          "to": "Quest:23:WolvenKit.RED4.Types.questWorldDataManagerNodeDefinition:66",
          "toSocket": "182"
        },
        {
          "from": "Quest:24:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:68",
          "fromSocket": "193",
          "to": "Quest:31:WolvenKit.RED4.Types.questInteractiveObjectManagerNodeDefinition:149",
          "toSocket": "195"
        },
        {
          "from": "Quest:26:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:71",
          "fromSocket": "201",
          "to": "Quest:25:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:70",
          "toSocket": "199"
        },
        {
          "from": "Quest:25:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:70",
          "fromSocket": "45",
          "to": "Quest:30:WolvenKit.RED4.Types.questPhaseNodeDefinition:138",
          "toSocket": "47"
        },
        {
          "from": "Quest:25:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:70",
          "fromSocket": "45",
          "to": "Quest:29:WolvenKit.RED4.Types.questPhaseNodeDefinition:127",
          "toSocket": "49"
        },
        {
          "from": "Quest:25:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:70",
          "fromSocket": "45",
          "to": "Quest:28:WolvenKit.RED4.Types.questPhaseNodeDefinition:107",
          "toSocket": "51"
        },
        {
          "from": "Quest:25:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:70",
          "fromSocket": "45",
          "to": "Quest:27:WolvenKit.RED4.Types.questPhaseNodeDefinition:104",
          "toSocket": "53"
        },
        {
          "from": "Quest:32:WolvenKit.RED4.Types.questSpawnManagerNodeDefinition:150",
          "fromSocket": "117",
          "to": "Quest:41:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:161",
          "toSocket": "119"
        },
        {
          "from": "Quest:34:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:154",
          "fromSocket": "1177",
          "to": "Quest:35:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:155",
          "toSocket": "1179"
        },
        {
          "from": "Quest:36:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:156",
          "fromSocket": "1189",
          "to": "Quest:37:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:157",
          "toSocket": "1191"
        },
        {
          "from": "Quest:40:WolvenKit.RED4.Types.questConditionNodeDefinition:160",
          "fromSocket": "1204",
          "to": "Quest:39:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:159",
          "toSocket": "1202"
        },
        {
          "from": "Quest:41:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:161",
          "fromSocket": "1214",
          "to": "Quest:40:WolvenKit.RED4.Types.questConditionNodeDefinition:160",
          "toSocket": "1212"
        },
        {
          "from": "Quest:40:WolvenKit.RED4.Types.questConditionNodeDefinition:160",
          "fromSocket": "1215",
          "to": "Quest:42:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:162",
          "toSocket": "1217"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2.104",
      "label": "Inline Phase #104",
      "resource": "mod/quest/phases/gig/pride_alt_gig_combat.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "id": 0,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #0",
          "category": "condition",
          "x": 255.0,
          "y": -34.5,
          "inputs": [
            {
              "id": "210",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "211",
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
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "factName": "pride_alt_gig_combat_started",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:1:WolvenKit.RED4.Types.questCombatNodeDefinition:2",
          "id": 2,
          "type": "questCombatNodeDefinition",
          "label": "Combat #2",
          "category": "other",
          "x": 541.5,
          "y": -1113.5,
          "inputs": [
            {
              "id": "235",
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
              "id": "236",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_1"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "questCombatNodeParams_ShootAt",
            "params": {
              "kind": "AISetCombatPresetCommandParams",
              "combatPreset": "IsCautious"
            }
          }
        },
        {
          "key": "Quest:2:WolvenKit.RED4.Types.questMiscAICommandNode:3",
          "id": 3,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #3",
          "category": "other",
          "x": 541.5,
          "y": -844.0,
          "inputs": [
            {
              "id": "239",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "218",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "240",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_1"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "questCombatNodeParams_RestrictMovementToArea",
              "area": "$/mod/arasaka_estate_guard_sniper/#arasaka_estate_gig_sniper"
            }
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questCombatNodeDefinition:5",
          "id": 5,
          "type": "questCombatNodeDefinition",
          "label": "Combat #5",
          "category": "other",
          "x": 532.5000000000001,
          "y": 414.5,
          "inputs": [
            {
              "id": "243",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "228",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "244",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_1"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_netrunner",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "questCombatNodeParams_ShootAt",
            "params": {
              "kind": "AISetCombatPresetCommandParams",
              "combatPreset": "IsDefensive"
            }
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questMiscAICommandNode:6",
          "id": 6,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #6",
          "category": "other",
          "x": 532.5000000000001,
          "y": 190.0,
          "inputs": [
            {
              "id": "247",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "226",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "248",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_1"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_netrunner",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "questCombatNodeParams_RestrictMovementToArea",
              "area": "$/mod/arasaka_estate_guard_netrunner/#arasaka_estate_gig_netrunner"
            }
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questCombatNodeDefinition:7",
          "id": 7,
          "type": "questCombatNodeDefinition",
          "label": "Combat #7",
          "category": "other",
          "x": 526.0,
          "y": -619.4999999999999,
          "inputs": [
            {
              "id": "251",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "220",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "252",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_4",
                "entry_5",
                "entry_6"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "questCombatNodeParams_ShootAt",
            "params": {
              "kind": "AISetCombatPresetCommandParams",
              "combatPreset": "IsReckless"
            }
          }
        },
        {
          "key": "Quest:6:WolvenKit.RED4.Types.questCombatNodeDefinition:11",
          "id": 11,
          "type": "questCombatNodeDefinition",
          "label": "Combat #11",
          "category": "other",
          "x": 538.0,
          "y": -349.5,
          "inputs": [
            {
              "id": "255",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "222",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "256",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_3"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "questCombatNodeParams_ShootAt",
            "params": {
              "kind": "AISetCombatPresetCommandParams",
              "combatPreset": "IsAggressive"
            }
          }
        },
        {
          "key": "Quest:7:WolvenKit.RED4.Types.questCombatNodeDefinition:12",
          "id": 12,
          "type": "questCombatNodeDefinition",
          "label": "Combat #12",
          "category": "other",
          "x": 538.0,
          "y": -79.5,
          "inputs": [
            {
              "id": "259",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "224",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "260",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_9"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "questCombatNodeParams_ShootAt",
            "params": {
              "kind": "AISetCombatPresetCommandParams",
              "combatPreset": "IsBalanced"
            }
          }
        },
        {
          "key": "Quest:8:WolvenKit.RED4.Types.questInputNodeDefinition:23",
          "id": 23,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -1024.0,
          "y": -19.499999999999773,
          "inputs": [
            {
              "id": "262",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "263",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "socketName": "In1"
          }
        },
        {
          "key": "Quest:9:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:24",
          "id": 24,
          "type": "questUseWorkspotNodeDefinition",
          "label": "Use Workspot #24",
          "category": "other",
          "x": 561.0000000000001,
          "y": 684.5,
          "inputs": [
            {
              "id": "268",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "269",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "272",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_1"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_netrunner",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "paramsV1": {
              "kind": "questUseWorkspotParamsV1",
              "changeWorkspot": 1,
              "continueInCombat": 0,
              "dangleResetSimulation": 0,
              "enableIdleMode": 0,
              "entryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "entryTag": "None",
              "exitAnimName": "None",
              "exitEntryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "finishAnimation": 1,
              "forceEntryAnimName": "None",
              "function": "StopWorkspot",
              "instant": 1,
              "isPlayer": 0,
              "isWorkspotInfinite": 1,
              "jumpToEntry": 0,
              "maxAnimTimeLimit": 0,
              "meshDissolvingEnabled": 1,
              "movementType": "Walk",
              "playerParams": {
                "kind": "questUseWorkspotPlayerParams",
                "applyCameraParams": 0,
                "cameraSettings": {
                  "kind": "gameTier3CameraSettings",
                  "pitchBottomLimit": 45,
                  "pitchSpeedMultiplier": 1,
                  "pitchTopLimit": 60,
                  "yawLeftLimit": 60,
                  "yawRightLimit": 60,
                  "yawSpeedMultiplier": 1
                },
                "cameraUseTrajectorySpace": 1,
                "emptyHands": 0,
                "parallaxSpace": "Trajectory",
                "parallaxWeight": 1,
                "tier": "Tier3",
                "vehicleProceduralCameraWeight": 1
              },
              "repeatCommandOnInterrupt": 1,
              "teleport": 0,
              "workExcludedGestures": [],
              "workspotNode": "$/mod/estate_netrunner/#arasaka_estate_gig_netrunner"
            }
          }
        },
        {
          "key": "Quest:10:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:25",
          "id": 25,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #25",
          "category": "condition",
          "x": -793.0,
          "y": -64.49999999999977,
          "inputs": [
            {
              "id": "283",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "265",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "213",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questLogicalCondition",
              "conditions": [
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterCombat_ConditionType",
                    "inverted": 0,
                    "isPlayer": 1,
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [
                        "entry_1",
                        "entry_2",
                        "entry_3",
                        "entry_4",
                        "entry_5",
                        "entry_6",
                        "entry_7",
                        "entry_8",
                        "entry_9",
                        "entry_10",
                        "entry_11",
                        "entry_12"
                      ],
                      "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    }
                  }
                },
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterCombat_ConditionType",
                    "inverted": 0,
                    "isPlayer": 1,
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [
                        "entry_1"
                      ],
                      "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_netrunner",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    }
                  }
                },
                {
                  "kind": "questCharacterCondition",
                  "type": {
                    "kind": "questCharacterCombat_ConditionType",
                    "inverted": 0,
                    "isPlayer": 1,
                    "objectRef": {
                      "kind": "gameEntityReference",
                      "dynamicEntityUniqueName": "None",
                      "names": [
                        "entry_1"
                      ],
                      "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                      "sceneActorContextName": "None",
                      "slotName": "None",
                      "type": "EntityRef"
                    }
                  }
                },
                {
                  "kind": "questObjectCondition",
                  "type": {
                    "kind": "questDevice_ConditionType",
                    "deviceConditionFunction": "IsSystemInCombat",
                    "deviceControllerClass": "SecuritySystemControllerPS",
                    "functionParameters": [],
                    "objectRef": "$/mod/system/#arasaka_estate_gig_pride_security_system"
                  }
                }
              ],
              "operation": "OR"
            }
          }
        },
        {
          "key": "Quest:11:WolvenKit.RED4.Types.questEventManagerNodeDefinition:26",
          "id": 26,
          "type": "questEventManagerNodeDefinition",
          "label": "Event Manager #26",
          "category": "other",
          "x": 597.5000000000001,
          "y": 924.5,
          "inputs": [
            {
              "id": "286",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "230",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "287",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "componentName": "controller",
            "event": {
              "kind": "QuestCombatActionNotification",
              "notificationScope": "GLOBAL",
              "notifySpecificNPCs": [
                {
                  "kind": "NPCReference",
                  "communitySpawner": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "entryName": "None"
                },
                {
                  "kind": "NPCReference",
                  "communitySpawner": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_netrunner",
                  "entryName": "None"
                },
                {
                  "kind": "NPCReference",
                  "communitySpawner": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                  "entryName": "None"
                }
              ],
              "revealPlayerSettings": {
                "kind": "RevealPlayerSettings",
                "revealPlayer": "REVEAL_ONCE",
                "revealPlayerOutsideSecurityPerimeter": 0
              }
            },
            "isObjectPlayer": 0,
            "isUiEvent": 0,
            "managerName": "SecurityManager",
            "objectRef": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [],
              "reference": "$/mod/system/#arasaka_estate_gig_pride_security_system",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "PSClassName": "SecuritySystemControllerPS"
          }
        },
        {
          "key": "Quest:12:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:27",
          "id": 27,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #27",
          "category": "other",
          "x": 511.79546163918167,
          "y": 726.6006313837028,
          "inputs": [
            {
              "id": "289",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "232",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "271",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "did_netrunner_wake_up",
              "setExactValue": 1,
              "value": 1
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:10:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:25",
          "fromSocket": "213",
          "to": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "toSocket": "211"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "214",
          "to": "Quest:1:WolvenKit.RED4.Types.questCombatNodeDefinition:2",
          "toSocket": "216"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "214",
          "to": "Quest:2:WolvenKit.RED4.Types.questMiscAICommandNode:3",
          "toSocket": "218"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "214",
          "to": "Quest:5:WolvenKit.RED4.Types.questCombatNodeDefinition:7",
          "toSocket": "220"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "214",
          "to": "Quest:6:WolvenKit.RED4.Types.questCombatNodeDefinition:11",
          "toSocket": "222"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "214",
          "to": "Quest:7:WolvenKit.RED4.Types.questCombatNodeDefinition:12",
          "toSocket": "224"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "214",
          "to": "Quest:4:WolvenKit.RED4.Types.questMiscAICommandNode:6",
          "toSocket": "226"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "214",
          "to": "Quest:3:WolvenKit.RED4.Types.questCombatNodeDefinition:5",
          "toSocket": "228"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "214",
          "to": "Quest:11:WolvenKit.RED4.Types.questEventManagerNodeDefinition:26",
          "toSocket": "230"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:0",
          "fromSocket": "214",
          "to": "Quest:12:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:27",
          "toSocket": "232"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questInputNodeDefinition:23",
          "fromSocket": "263",
          "to": "Quest:10:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:25",
          "toSocket": "265"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:27",
          "fromSocket": "271",
          "to": "Quest:9:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:24",
          "toSocket": "269"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2.107",
      "label": "Inline Phase #107",
      "resource": "mod/quest/phases/gig/pride_alt_gig_combat.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:105",
          "id": 105,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #105",
          "category": "condition",
          "x": -2340.0,
          "y": -474.99999999999966,
          "inputs": [
            {
              "id": "298",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "299",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "310",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 8,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_1",
                    "entry_2",
                    "entry_3",
                    "entry_4",
                    "entry_5",
                    "entry_6",
                    "entry_7",
                    "entry_8",
                    "entry_10",
                    "entry_11",
                    "entry_12"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:106",
          "id": 106,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #106",
          "category": "condition",
          "x": -2577.0,
          "y": -294.99999999999966,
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
              "id": "301",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "factName": "pride_gig_active",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:2:WolvenKit.RED4.Types.questInputNodeDefinition:107",
          "id": 107,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -2808.0,
          "y": -279.99999999999966,
          "inputs": [
            {
              "id": "321",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "319",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "socketName": "In1"
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:108",
          "id": 108,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #108",
          "category": "condition",
          "x": -1354.0,
          "y": 335.0000000000002,
          "inputs": [
            {
              "id": "326",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "327",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "330",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_9"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:109",
          "id": 109,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #109",
          "category": "condition",
          "x": -2133.0,
          "y": -294.99999999999966,
          "inputs": [
            {
              "id": "337",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "305",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "338",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_1"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_netrunner",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:110",
          "id": 110,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #110",
          "category": "condition",
          "x": -2124.0,
          "y": -114.99999999999977,
          "inputs": [
            {
              "id": "345",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "307",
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
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_1"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:6:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:111",
          "id": 111,
          "type": "questPauseConditionNodeDefinition",
          "label": "Character Condition #111",
          "category": "condition",
          "x": -2340.0,
          "y": -654.9999999999997,
          "inputs": [
            {
              "id": "353",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "303",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "354",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 4,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_1",
                    "entry_2",
                    "entry_3",
                    "entry_4",
                    "entry_5",
                    "entry_6",
                    "entry_7",
                    "entry_8",
                    "entry_10",
                    "entry_11",
                    "entry_12"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:7:WolvenKit.RED4.Types.questConditionNodeDefinition:113",
          "id": 113,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #113",
          "category": "condition",
          "x": -1354.0,
          "y": -971.9999999999998,
          "inputs": [
            {
              "id": "361",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "356",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "362",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "365",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_3"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:8:WolvenKit.RED4.Types.questConditionNodeDefinition:118",
          "id": 118,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #118",
          "category": "condition",
          "x": -1354.0,
          "y": -519.9999999999998,
          "inputs": [
            {
              "id": "372",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "312",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "373",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "376",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_3"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:9:WolvenKit.RED4.Types.questConditionNodeDefinition:119",
          "id": 119,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #119",
          "category": "condition",
          "x": -236.0,
          "y": 605.0000000000002,
          "inputs": [
            {
              "id": "383",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "384",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "387",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "390",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_3"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:10:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:122",
          "id": 122,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #122",
          "category": "other",
          "x": -670.0,
          "y": -1243.9999999999998,
          "inputs": [
            {
              "id": "394",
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
              "id": "395",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_3"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_call_in_confusion"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:11:WolvenKit.RED4.Types.questConditionNodeDefinition:123",
          "id": 123,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #123",
          "category": "condition",
          "x": -1351.0,
          "y": -294.9999999999998,
          "inputs": [
            {
              "id": "401",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "340",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "402",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "405",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_1"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:12:WolvenKit.RED4.Types.questConditionNodeDefinition:124",
          "id": 124,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #124",
          "category": "condition",
          "x": -1360.0,
          "y": 155.00000000000023,
          "inputs": [
            {
              "id": "412",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "348",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "413",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "416",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_1"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_netrunner",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:13:WolvenKit.RED4.Types.questConditionNodeDefinition:125",
          "id": 125,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #125",
          "category": "condition",
          "x": 318.0,
          "y": 875.0,
          "inputs": [
            {
              "id": "423",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "392",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "424",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "427",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_4"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:14:WolvenKit.RED4.Types.questConditionNodeDefinition:126",
          "id": 126,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #126",
          "category": "condition",
          "x": 872.0,
          "y": 1100.0,
          "inputs": [
            {
              "id": "434",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "429",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "435",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "438",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_5"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:15:WolvenKit.RED4.Types.questConditionNodeDefinition:127",
          "id": 127,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #127",
          "category": "condition",
          "x": 318.0,
          "y": -519.9999999999998,
          "inputs": [
            {
              "id": "445",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "446",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "449",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "452",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_6"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:16:WolvenKit.RED4.Types.questConditionNodeDefinition:128",
          "id": 128,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #128",
          "category": "condition",
          "x": 1980.0,
          "y": 1100.0,
          "inputs": [
            {
              "id": "459",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "460",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "463",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "466",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_1"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:17:WolvenKit.RED4.Types.questConditionNodeDefinition:131",
          "id": 131,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #131",
          "category": "condition",
          "x": -792.0,
          "y": -519.9999999999998,
          "inputs": [
            {
              "id": "471",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "378",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "472",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "475",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_4"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:18:WolvenKit.RED4.Types.questConditionNodeDefinition:132",
          "id": 132,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #132",
          "category": "condition",
          "x": -794.0,
          "y": -973.9999999999998,
          "inputs": [
            {
              "id": "482",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "367",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "483",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "486",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_4"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:19:WolvenKit.RED4.Types.questConditionNodeDefinition:133",
          "id": 133,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #133",
          "category": "condition",
          "x": -236.0,
          "y": -519.9999999999998,
          "inputs": [
            {
              "id": "493",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "477",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "494",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "448",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_5"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:20:WolvenKit.RED4.Types.questConditionNodeDefinition:134",
          "id": 134,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #134",
          "category": "condition",
          "x": -236.0,
          "y": -969.9999999999998,
          "inputs": [
            {
              "id": "501",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "488",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "502",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "505",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_5"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:21:WolvenKit.RED4.Types.questConditionNodeDefinition:135",
          "id": 135,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #135",
          "category": "condition",
          "x": 1426.0000000000002,
          "y": 1100.0,
          "inputs": [
            {
              "id": "512",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "440",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "513",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "462",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_6"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:22:WolvenKit.RED4.Types.questConditionNodeDefinition:136",
          "id": 136,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #136",
          "category": "condition",
          "x": 318.0,
          "y": -969.9999999999998,
          "inputs": [
            {
              "id": "520",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "507",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "521",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "524",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_6"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:23:WolvenKit.RED4.Types.questConditionNodeDefinition:137",
          "id": 137,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #137",
          "category": "condition",
          "x": 875.0,
          "y": -519.9999999999999,
          "inputs": [
            {
              "id": "531",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "454",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "532",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "535",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_1"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:24:WolvenKit.RED4.Types.questConditionNodeDefinition:138",
          "id": 138,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #138",
          "category": "condition",
          "x": 875.0,
          "y": -969.9999999999999,
          "inputs": [
            {
              "id": "540",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "526",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "541",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "544",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_1"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:25:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:139",
          "id": 139,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #139",
          "category": "other",
          "x": -670.0,
          "y": -789.9999999999998,
          "inputs": [
            {
              "id": "546",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "375",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "547",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_3"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_call_backup"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:26:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:140",
          "id": 140,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #140",
          "category": "other",
          "x": -114.0,
          "y": -1239.9999999999998,
          "inputs": [
            {
              "id": "550",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "485",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "551",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_4"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "battlecry_curse_var_1"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:27:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:141",
          "id": 141,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #141",
          "category": "other",
          "x": -114.0,
          "y": -789.9999999999998,
          "inputs": [
            {
              "id": "554",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "474",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "555",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_4"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_battlecry_curse_var_1"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:28:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:142",
          "id": 142,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #142",
          "category": "other",
          "x": 994.0,
          "y": 830.0,
          "inputs": [
            {
              "id": "558",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "426",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "559",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_4"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_2"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:29:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:143",
          "id": 143,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #143",
          "category": "other",
          "x": 440.0,
          "y": -1239.9999999999998,
          "inputs": [
            {
              "id": "562",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "504",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "563",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_5"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_call_in_confusion"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:30:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:144",
          "id": 144,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #144",
          "category": "other",
          "x": 440.0,
          "y": -789.9999999999998,
          "inputs": [
            {
              "id": "566",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "496",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "567",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_5"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_call_backup"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:31:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:145",
          "id": 145,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #145",
          "category": "other",
          "x": 1548.0000000000002,
          "y": 830.0,
          "inputs": [
            {
              "id": "570",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "437",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "571",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_5"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "flank_order"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:32:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:146",
          "id": 146,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #146",
          "category": "other",
          "x": 994.0,
          "y": -1239.9999999999998,
          "inputs": [
            {
              "id": "574",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "523",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "575",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_6"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "battlecry_curse_var_2"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:33:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:147",
          "id": 147,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #147",
          "category": "other",
          "x": 994.0,
          "y": -789.9999999999999,
          "inputs": [
            {
              "id": "578",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "451",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "579",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_6"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_battlecry_curse_var_1"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:34:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:148",
          "id": 148,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #148",
          "category": "other",
          "x": 2099.0,
          "y": 830.0,
          "inputs": [
            {
              "id": "582",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "515",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "583",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_6"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_2"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:35:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:149",
          "id": 149,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #149",
          "category": "other",
          "x": 1548.0,
          "y": -1015.0,
          "inputs": [
            {
              "id": "586",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "543",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "587",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_1"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_1"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:36:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:150",
          "id": 150,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #150",
          "category": "other",
          "x": 1548.0,
          "y": -564.9999999999999,
          "inputs": [
            {
              "id": "590",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "534",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "591",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_1"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_2"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:37:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:151",
          "id": 151,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #151",
          "category": "other",
          "x": 2528.0,
          "y": 1055.0,
          "inputs": [
            {
              "id": "594",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "465",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "595",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_1"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_danger_var_1"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:38:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:152",
          "id": 152,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #152",
          "category": "other",
          "x": -670.0,
          "y": -339.9999999999998,
          "inputs": [
            {
              "id": "598",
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
              "id": "599",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_1"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_sniper",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_2"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:39:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:153",
          "id": 153,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #153",
          "category": "other",
          "x": -670.0,
          "y": 110.00000000000023,
          "inputs": [
            {
              "id": "602",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "415",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "603",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_1"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_netrunner",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_2"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:40:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:154",
          "id": 154,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #154",
          "category": "other",
          "x": 994.0,
          "y": 560.0000000000002,
          "inputs": [
            {
              "id": "606",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "607",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "610",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_3"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "flank_order"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:41:WolvenKit.RED4.Types.questConditionNodeDefinition:155",
          "id": 155,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #155",
          "category": "condition",
          "x": -792.0,
          "y": -69.99999999999977,
          "inputs": [
            {
              "id": "616",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "407",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "617",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "620",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_3"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:42:WolvenKit.RED4.Types.questConditionNodeDefinition:156",
          "id": 156,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #156",
          "category": "condition",
          "x": -792.0,
          "y": 380.0000000000002,
          "inputs": [
            {
              "id": "627",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "418",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "628",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "631",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_3"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:43:WolvenKit.RED4.Types.questConditionNodeDefinition:157",
          "id": 157,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #157",
          "category": "condition",
          "x": 318.0,
          "y": 380.0000000000002,
          "inputs": [
            {
              "id": "638",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "639",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "642",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "645",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_5"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:44:WolvenKit.RED4.Types.questConditionNodeDefinition:158",
          "id": 158,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #158",
          "category": "condition",
          "x": 318.0,
          "y": -69.99999999999977,
          "inputs": [
            {
              "id": "652",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "653",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "656",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "659",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_5"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:45:WolvenKit.RED4.Types.questConditionNodeDefinition:159",
          "id": 159,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #159",
          "category": "condition",
          "x": -236.0,
          "y": -69.99999999999977,
          "inputs": [
            {
              "id": "666",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "622",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "667",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "655",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_4"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:46:WolvenKit.RED4.Types.questConditionNodeDefinition:160",
          "id": 160,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #160",
          "category": "condition",
          "x": -236.0,
          "y": 380.0000000000002,
          "inputs": [
            {
              "id": "674",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "633",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "675",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "641",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_4"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:47:WolvenKit.RED4.Types.questConditionNodeDefinition:161",
          "id": 161,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #161",
          "category": "condition",
          "x": 872.0,
          "y": 380.0000000000002,
          "inputs": [
            {
              "id": "682",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "647",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "683",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "686",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_6"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:48:WolvenKit.RED4.Types.questConditionNodeDefinition:162",
          "id": 162,
          "type": "questConditionNodeDefinition",
          "label": "Character Condition #162",
          "category": "condition",
          "x": 872.0,
          "y": -69.99999999999977,
          "inputs": [
            {
              "id": "691",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "661",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "692",
              "name": "False",
              "kind": "Output"
            },
            {
              "id": "695",
              "name": "True",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questCharacterCondition",
              "type": {
                "kind": "questCharacterKilled_ConditionType",
                "comparisonParams": {
                  "kind": "questComparisonParam",
                  "comparisonType": "GreaterOrEqual",
                  "count": 1,
                  "entireCommunity": 0
                },
                "defeated": 1,
                "killed": 1,
                "objectRef": {
                  "kind": "gameEntityReference",
                  "dynamicEntityUniqueName": "None",
                  "names": [
                    "entry_6"
                  ],
                  "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                  "sceneActorContextName": "None",
                  "slotName": "None",
                  "type": "EntityRef"
                },
                "source": null,
                "unconscious": 0
              }
            }
          }
        },
        {
          "key": "Quest:49:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:163",
          "id": 163,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #163",
          "category": "other",
          "x": -114.0,
          "y": -339.9999999999998,
          "inputs": [
            {
              "id": "697",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "619",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "698",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_3"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_danger_var_1"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:50:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:164",
          "id": 164,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #164",
          "category": "other",
          "x": -114.0,
          "y": 110.00000000000023,
          "inputs": [
            {
              "id": "701",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "630",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "702",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_3"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_1"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:51:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:165",
          "id": 165,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #165",
          "category": "other",
          "x": 440.0,
          "y": -339.9999999999998,
          "inputs": [
            {
              "id": "705",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "669",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "706",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_4"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_2"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:52:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:166",
          "id": 166,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #166",
          "category": "other",
          "x": 440.0,
          "y": 110.00000000000023,
          "inputs": [
            {
              "id": "709",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "677",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "710",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_4"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "battlecry_morale_var_3"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:53:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:167",
          "id": 167,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #167",
          "category": "other",
          "x": 994.0,
          "y": -339.9999999999998,
          "inputs": [
            {
              "id": "713",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "658",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "714",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_5"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_danger_var_1"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:54:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:168",
          "id": 168,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #168",
          "category": "other",
          "x": 994.0,
          "y": 110.00000000000023,
          "inputs": [
            {
              "id": "717",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "644",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "718",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_5"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_1"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:55:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:169",
          "id": 169,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #169",
          "category": "other",
          "x": 1548.0,
          "y": -115.0,
          "inputs": [
            {
              "id": "721",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "694",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "722",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_6"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "apuc_squad_member_died_var_2"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:56:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:170",
          "id": 170,
          "type": "questVoicesetManagerNodeDefinition",
          "label": "Play Voiceset Node Type #170",
          "category": "other",
          "x": 1548.0,
          "y": 335.0,
          "inputs": [
            {
              "id": "725",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "685",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "726",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questPlayVoiceset_NodeType",
              "params": [
                {
                  "kind": "questPlayVoiceset_NodeTypeParams",
                  "isPlayer": 0,
                  "overrideVisualStyle": 0,
                  "overrideVoiceoverExpression": 0,
                  "overridingVisualStyle": "regular",
                  "overridingVoiceoverContext": "Vo_Context_Combat",
                  "overridingVoiceoverExpression": "Vo_Expression_Spoken",
                  "playOnlyGrunt": 0,
                  "puppetRef": {
                    "kind": "gameEntityReference",
                    "dynamicEntityUniqueName": "None",
                    "names": [
                      "entry_6"
                    ],
                    "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
                    "sceneActorContextName": "None",
                    "slotName": "None",
                    "type": "EntityRef"
                  },
                  "useVoicesetSystem": 1,
                  "voicesetName": "battlecry_morale_var_3"
                }
              ]
            }
          }
        },
        {
          "key": "Quest:57:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:171",
          "id": 171,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #171",
          "category": "other",
          "x": -1973.5,
          "y": 65.00000000000023,
          "inputs": [
            {
              "id": "729",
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
              "id": "329",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "before_entry_9_killed",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:58:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:172",
          "id": 172,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #172",
          "category": "other",
          "x": -638.5,
          "y": 560.0000000000002,
          "inputs": [
            {
              "id": "732",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "332",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "386",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "after_entry_9_killed",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:59:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:173",
          "id": 173,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #173",
          "category": "other",
          "x": 440.0,
          "y": 590.0000000000002,
          "inputs": [
            {
              "id": "735",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "389",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "609",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "does_entry_3_speak_after_entry_9_is_killed",
              "setExactValue": 1,
              "value": 1
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:106",
          "fromSocket": "301",
          "to": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:105",
          "toSocket": "299"
        },
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:105",
          "fromSocket": "310",
          "to": "Quest:8:WolvenKit.RED4.Types.questConditionNodeDefinition:118",
          "toSocket": "312"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questInputNodeDefinition:107",
          "fromSocket": "319",
          "to": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:106",
          "toSocket": "317"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:106",
          "fromSocket": "301",
          "to": "Quest:6:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:111",
          "toSocket": "303"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:106",
          "fromSocket": "301",
          "to": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:109",
          "toSocket": "305"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:106",
          "fromSocket": "301",
          "to": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:110",
          "toSocket": "307"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:106",
          "fromSocket": "301",
          "to": "Quest:57:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:171",
          "toSocket": "309"
        },
        {
          "from": "Quest:57:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:171",
          "fromSocket": "329",
          "to": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:108",
          "toSocket": "327"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:108",
          "fromSocket": "330",
          "to": "Quest:58:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:172",
          "toSocket": "332"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:109",
          "fromSocket": "338",
          "to": "Quest:11:WolvenKit.RED4.Types.questConditionNodeDefinition:123",
          "toSocket": "340"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:110",
          "fromSocket": "346",
          "to": "Quest:12:WolvenKit.RED4.Types.questConditionNodeDefinition:124",
          "toSocket": "348"
        },
        {
          "from": "Quest:6:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:111",
          "fromSocket": "354",
          "to": "Quest:7:WolvenKit.RED4.Types.questConditionNodeDefinition:113",
          "toSocket": "356"
        },
        {
          "from": "Quest:7:WolvenKit.RED4.Types.questConditionNodeDefinition:113",
          "fromSocket": "362",
          "to": "Quest:10:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:122",
          "toSocket": "364"
        },
        {
          "from": "Quest:7:WolvenKit.RED4.Types.questConditionNodeDefinition:113",
          "fromSocket": "365",
          "to": "Quest:18:WolvenKit.RED4.Types.questConditionNodeDefinition:132",
          "toSocket": "367"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questConditionNodeDefinition:118",
          "fromSocket": "373",
          "to": "Quest:25:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:139",
          "toSocket": "375"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questConditionNodeDefinition:118",
          "fromSocket": "376",
          "to": "Quest:17:WolvenKit.RED4.Types.questConditionNodeDefinition:131",
          "toSocket": "378"
        },
        {
          "from": "Quest:58:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:172",
          "fromSocket": "386",
          "to": "Quest:9:WolvenKit.RED4.Types.questConditionNodeDefinition:119",
          "toSocket": "384"
        },
        {
          "from": "Quest:9:WolvenKit.RED4.Types.questConditionNodeDefinition:119",
          "fromSocket": "387",
          "to": "Quest:59:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:173",
          "toSocket": "389"
        },
        {
          "from": "Quest:9:WolvenKit.RED4.Types.questConditionNodeDefinition:119",
          "fromSocket": "390",
          "to": "Quest:13:WolvenKit.RED4.Types.questConditionNodeDefinition:125",
          "toSocket": "392"
        },
        {
          "from": "Quest:11:WolvenKit.RED4.Types.questConditionNodeDefinition:123",
          "fromSocket": "402",
          "to": "Quest:38:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:152",
          "toSocket": "404"
        },
        {
          "from": "Quest:11:WolvenKit.RED4.Types.questConditionNodeDefinition:123",
          "fromSocket": "405",
          "to": "Quest:41:WolvenKit.RED4.Types.questConditionNodeDefinition:155",
          "toSocket": "407"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questConditionNodeDefinition:124",
          "fromSocket": "413",
          "to": "Quest:39:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:153",
          "toSocket": "415"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questConditionNodeDefinition:124",
          "fromSocket": "416",
          "to": "Quest:42:WolvenKit.RED4.Types.questConditionNodeDefinition:156",
          "toSocket": "418"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questConditionNodeDefinition:125",
          "fromSocket": "424",
          "to": "Quest:28:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:142",
          "toSocket": "426"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questConditionNodeDefinition:125",
          "fromSocket": "427",
          "to": "Quest:14:WolvenKit.RED4.Types.questConditionNodeDefinition:126",
          "toSocket": "429"
        },
        {
          "from": "Quest:14:WolvenKit.RED4.Types.questConditionNodeDefinition:126",
          "fromSocket": "435",
          "to": "Quest:31:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:145",
          "toSocket": "437"
        },
        {
          "from": "Quest:14:WolvenKit.RED4.Types.questConditionNodeDefinition:126",
          "fromSocket": "438",
          "to": "Quest:21:WolvenKit.RED4.Types.questConditionNodeDefinition:135",
          "toSocket": "440"
        },
        {
          "from": "Quest:19:WolvenKit.RED4.Types.questConditionNodeDefinition:133",
          "fromSocket": "448",
          "to": "Quest:15:WolvenKit.RED4.Types.questConditionNodeDefinition:127",
          "toSocket": "446"
        },
        {
          "from": "Quest:15:WolvenKit.RED4.Types.questConditionNodeDefinition:127",
          "fromSocket": "449",
          "to": "Quest:33:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:147",
          "toSocket": "451"
        },
        {
          "from": "Quest:15:WolvenKit.RED4.Types.questConditionNodeDefinition:127",
          "fromSocket": "452",
          "to": "Quest:23:WolvenKit.RED4.Types.questConditionNodeDefinition:137",
          "toSocket": "454"
        },
        {
          "from": "Quest:21:WolvenKit.RED4.Types.questConditionNodeDefinition:135",
          "fromSocket": "462",
          "to": "Quest:16:WolvenKit.RED4.Types.questConditionNodeDefinition:128",
          "toSocket": "460"
        },
        {
          "from": "Quest:16:WolvenKit.RED4.Types.questConditionNodeDefinition:128",
          "fromSocket": "463",
          "to": "Quest:37:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:151",
          "toSocket": "465"
        },
        {
          "from": "Quest:17:WolvenKit.RED4.Types.questConditionNodeDefinition:131",
          "fromSocket": "472",
          "to": "Quest:27:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:141",
          "toSocket": "474"
        },
        {
          "from": "Quest:17:WolvenKit.RED4.Types.questConditionNodeDefinition:131",
          "fromSocket": "475",
          "to": "Quest:19:WolvenKit.RED4.Types.questConditionNodeDefinition:133",
          "toSocket": "477"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questConditionNodeDefinition:132",
          "fromSocket": "483",
          "to": "Quest:26:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:140",
          "toSocket": "485"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questConditionNodeDefinition:132",
          "fromSocket": "486",
          "to": "Quest:20:WolvenKit.RED4.Types.questConditionNodeDefinition:134",
          "toSocket": "488"
        },
        {
          "from": "Quest:19:WolvenKit.RED4.Types.questConditionNodeDefinition:133",
          "fromSocket": "494",
          "to": "Quest:30:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:144",
          "toSocket": "496"
        },
        {
          "from": "Quest:20:WolvenKit.RED4.Types.questConditionNodeDefinition:134",
          "fromSocket": "502",
          "to": "Quest:29:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:143",
          "toSocket": "504"
        },
        {
          "from": "Quest:20:WolvenKit.RED4.Types.questConditionNodeDefinition:134",
          "fromSocket": "505",
          "to": "Quest:22:WolvenKit.RED4.Types.questConditionNodeDefinition:136",
          "toSocket": "507"
        },
        {
          "from": "Quest:21:WolvenKit.RED4.Types.questConditionNodeDefinition:135",
          "fromSocket": "513",
          "to": "Quest:34:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:148",
          "toSocket": "515"
        },
        {
          "from": "Quest:22:WolvenKit.RED4.Types.questConditionNodeDefinition:136",
          "fromSocket": "521",
          "to": "Quest:32:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:146",
          "toSocket": "523"
        },
        {
          "from": "Quest:22:WolvenKit.RED4.Types.questConditionNodeDefinition:136",
          "fromSocket": "524",
          "to": "Quest:24:WolvenKit.RED4.Types.questConditionNodeDefinition:138",
          "toSocket": "526"
        },
        {
          "from": "Quest:23:WolvenKit.RED4.Types.questConditionNodeDefinition:137",
          "fromSocket": "532",
          "to": "Quest:36:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:150",
          "toSocket": "534"
        },
        {
          "from": "Quest:24:WolvenKit.RED4.Types.questConditionNodeDefinition:138",
          "fromSocket": "541",
          "to": "Quest:35:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:149",
          "toSocket": "543"
        },
        {
          "from": "Quest:59:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:173",
          "fromSocket": "609",
          "to": "Quest:40:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:154",
          "toSocket": "607"
        },
        {
          "from": "Quest:41:WolvenKit.RED4.Types.questConditionNodeDefinition:155",
          "fromSocket": "617",
          "to": "Quest:49:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:163",
          "toSocket": "619"
        },
        {
          "from": "Quest:41:WolvenKit.RED4.Types.questConditionNodeDefinition:155",
          "fromSocket": "620",
          "to": "Quest:45:WolvenKit.RED4.Types.questConditionNodeDefinition:159",
          "toSocket": "622"
        },
        {
          "from": "Quest:42:WolvenKit.RED4.Types.questConditionNodeDefinition:156",
          "fromSocket": "628",
          "to": "Quest:50:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:164",
          "toSocket": "630"
        },
        {
          "from": "Quest:42:WolvenKit.RED4.Types.questConditionNodeDefinition:156",
          "fromSocket": "631",
          "to": "Quest:46:WolvenKit.RED4.Types.questConditionNodeDefinition:160",
          "toSocket": "633"
        },
        {
          "from": "Quest:46:WolvenKit.RED4.Types.questConditionNodeDefinition:160",
          "fromSocket": "641",
          "to": "Quest:43:WolvenKit.RED4.Types.questConditionNodeDefinition:157",
          "toSocket": "639"
        },
        {
          "from": "Quest:43:WolvenKit.RED4.Types.questConditionNodeDefinition:157",
          "fromSocket": "642",
          "to": "Quest:54:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:168",
          "toSocket": "644"
        },
        {
          "from": "Quest:43:WolvenKit.RED4.Types.questConditionNodeDefinition:157",
          "fromSocket": "645",
          "to": "Quest:47:WolvenKit.RED4.Types.questConditionNodeDefinition:161",
          "toSocket": "647"
        },
        {
          "from": "Quest:45:WolvenKit.RED4.Types.questConditionNodeDefinition:159",
          "fromSocket": "655",
          "to": "Quest:44:WolvenKit.RED4.Types.questConditionNodeDefinition:158",
          "toSocket": "653"
        },
        {
          "from": "Quest:44:WolvenKit.RED4.Types.questConditionNodeDefinition:158",
          "fromSocket": "656",
          "to": "Quest:53:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:167",
          "toSocket": "658"
        },
        {
          "from": "Quest:44:WolvenKit.RED4.Types.questConditionNodeDefinition:158",
          "fromSocket": "659",
          "to": "Quest:48:WolvenKit.RED4.Types.questConditionNodeDefinition:162",
          "toSocket": "661"
        },
        {
          "from": "Quest:45:WolvenKit.RED4.Types.questConditionNodeDefinition:159",
          "fromSocket": "667",
          "to": "Quest:51:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:165",
          "toSocket": "669"
        },
        {
          "from": "Quest:46:WolvenKit.RED4.Types.questConditionNodeDefinition:160",
          "fromSocket": "675",
          "to": "Quest:52:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:166",
          "toSocket": "677"
        },
        {
          "from": "Quest:47:WolvenKit.RED4.Types.questConditionNodeDefinition:161",
          "fromSocket": "683",
          "to": "Quest:56:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:170",
          "toSocket": "685"
        },
        {
          "from": "Quest:48:WolvenKit.RED4.Types.questConditionNodeDefinition:162",
          "fromSocket": "692",
          "to": "Quest:55:WolvenKit.RED4.Types.questVoicesetManagerNodeDefinition:169",
          "toSocket": "694"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2.127",
      "label": "Inline Phase #127",
      "resource": "mod/quest/phases/gig/pride_alt_gig_combat.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:127",
          "id": 127,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -2196.125,
          "y": -170.49999999999983,
          "inputs": [
            {
              "id": "741",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "742",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "socketName": "In1"
          }
        },
        {
          "key": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:129",
          "id": 129,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #129",
          "category": "condition",
          "x": -1963.4375,
          "y": -185.49999999999983,
          "inputs": [
            {
              "id": "749",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "744",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "750",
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
              "triggerAreaRef": "#arasaka_estate_trigger_areas_gig_trigger_area_in",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:2:WolvenKit.RED4.Types.questAudioNodeDefinition:131",
          "id": 131,
          "type": "questAudioNodeDefinition",
          "label": "Audio Mix Node Type #131",
          "category": "other",
          "x": -142.0,
          "y": 17.000000000000057,
          "inputs": [
            {
              "id": "756",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "757",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "760",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questAudioMixNodeType",
              "mixSignpost": "ai_alerted"
            }
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questAudioNodeDefinition:149",
          "id": 149,
          "type": "questAudioNodeDefinition",
          "label": "Audio Mix Node Type #149",
          "category": "other",
          "x": 636.375,
          "y": 17.0,
          "inputs": [
            {
              "id": "765",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "766",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "769",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questAudioMixNodeType",
              "mixSignpost": "in_combat"
            }
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:151",
          "id": 151,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #151",
          "category": "condition",
          "x": -402.6875,
          "y": 24.500000000000057,
          "inputs": [
            {
              "id": "776",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "777",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "759",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "factName": "pride_alt_gig_stealth_failed",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:152",
          "id": 152,
          "type": "questPauseConditionNodeDefinition",
          "label": "Logical Condition #152",
          "category": "condition",
          "x": -1547.75,
          "y": -200.49999999999986,
          "inputs": [
            {
              "id": "785",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "754",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "786",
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
                    "factName": "pride_alt_gig_done",
                    "value": 0
                  }
                },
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
                  "triggerAreaRef": "#arasaka_estate_yellow_area_outline_gig_area_trigger_leave",
                  "type": "IsOutside"
                }
              ],
              "operation": "OR"
            }
          }
        },
        {
          "key": "Quest:6:WolvenKit.RED4.Types.questAudioNodeDefinition:153",
          "id": 153,
          "type": "questAudioNodeDefinition",
          "label": "Audio Mix Node Type #153",
          "category": "other",
          "x": 1995.125,
          "y": 177.9999999999999,
          "inputs": [
            {
              "id": "790",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "791",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "794",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questAudioMixNodeType",
              "mixSignpost": "combat_ended"
            }
          }
        },
        {
          "key": "Quest:7:WolvenKit.RED4.Types.questAudioNodeDefinition:154",
          "id": 154,
          "type": "questAudioNodeDefinition",
          "label": "Audio Mix Node Type #154",
          "category": "other",
          "x": -736.375,
          "y": -291.9999999999999,
          "inputs": [
            {
              "id": "797",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "798",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "746",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questAudioMixNodeType",
              "mixSignpost": "q302_militia_combat_stop"
            }
          }
        },
        {
          "key": "Quest:8:WolvenKit.RED4.Types.questConditionNodeDefinition:155",
          "id": 155,
          "type": "questConditionNodeDefinition",
          "label": "Object Condition #155",
          "category": "condition",
          "x": 1135.75,
          "y": 24.5,
          "inputs": [
            {
              "id": "805",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "806",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "811",
              "name": "True",
              "kind": "Output"
            },
            {
              "id": "814",
              "name": "False",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questDevice_ConditionType",
                "deviceConditionFunction": "IsSystemInCombat",
                "deviceControllerClass": "SecuritySystemControllerPS",
                "functionParameters": [],
                "objectRef": "$/mod/system/#arasaka_estate_gig_pride_security_system"
              }
            }
          }
        },
        {
          "key": "Quest:9:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:157",
          "id": 157,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #157",
          "category": "condition",
          "x": 1756.4375,
          "y": 185.5,
          "inputs": [
            {
              "id": "820",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "816",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "793",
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
                "seconds": 1
              }
            }
          }
        },
        {
          "key": "Quest:10:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:158",
          "id": 158,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #158",
          "category": "condition",
          "x": 1756.4375,
          "y": 5.499999999999943,
          "inputs": [
            {
              "id": "824",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "813",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "808",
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
                "seconds": 1
              }
            }
          }
        },
        {
          "key": "Quest:11:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:160",
          "id": 160,
          "type": "questPauseConditionNodeDefinition",
          "label": "Object Condition #160",
          "category": "condition",
          "x": 90.6875,
          "y": 24.500000000000057,
          "inputs": [
            {
              "id": "828",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "762",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "768",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questDevice_ConditionType",
                "deviceConditionFunction": "IsSystemInCombat",
                "deviceControllerClass": "SecuritySystemControllerPS",
                "functionParameters": [],
                "objectRef": "#arasaka_estate_gig_pride_security_system"
              }
            }
          }
        },
        {
          "key": "Quest:12:WolvenKit.RED4.Types.questAudioNodeDefinition:175",
          "id": 175,
          "type": "questAudioNodeDefinition",
          "label": "Audio Mix Node Type #175",
          "category": "other",
          "x": -1074.0625,
          "y": 17.000000000000114,
          "inputs": [
            {
              "id": "830",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "831",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "834",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questAudioMixNodeType",
              "mixSignpost": "q302_militia_incoming"
            }
          }
        },
        {
          "key": "Quest:13:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:176",
          "id": 176,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #176",
          "category": "other",
          "x": -1435.25,
          "y": 9.500000000000114,
          "inputs": [
            {
              "id": "839",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "752",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "833",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "audio_test_before",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:14:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:177",
          "id": 177,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #177",
          "category": "other",
          "x": -693.875,
          "y": 9.500000000000114,
          "inputs": [
            {
              "id": "842",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "836",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "779",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "audio_test_after",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:15:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:178",
          "id": 178,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #178",
          "category": "other",
          "x": -1029.5625,
          "y": -200.4999999999999,
          "inputs": [
            {
              "id": "845",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "788",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "800",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "did_audio_end_trigger?",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:16:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:179",
          "id": 179,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #179",
          "category": "other",
          "x": 869.0625,
          "y": 9.5,
          "inputs": [
            {
              "id": "848",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "771",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "810",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "did_combat_music_get_triggered",
              "setExactValue": 1,
              "value": 1
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:127",
          "fromSocket": "742",
          "to": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:129",
          "toSocket": "744"
        },
        {
          "from": "Quest:7:WolvenKit.RED4.Types.questAudioNodeDefinition:154",
          "fromSocket": "746",
          "to": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:129",
          "toSocket": "744"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:129",
          "fromSocket": "750",
          "to": "Quest:13:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:176",
          "toSocket": "752"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:129",
          "fromSocket": "750",
          "to": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:152",
          "toSocket": "754"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:151",
          "fromSocket": "759",
          "to": "Quest:2:WolvenKit.RED4.Types.questAudioNodeDefinition:131",
          "toSocket": "757"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questAudioNodeDefinition:131",
          "fromSocket": "760",
          "to": "Quest:11:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:160",
          "toSocket": "762"
        },
        {
          "from": "Quest:11:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:160",
          "fromSocket": "768",
          "to": "Quest:3:WolvenKit.RED4.Types.questAudioNodeDefinition:149",
          "toSocket": "766"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questAudioNodeDefinition:149",
          "fromSocket": "769",
          "to": "Quest:16:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:179",
          "toSocket": "771"
        },
        {
          "from": "Quest:14:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:177",
          "fromSocket": "779",
          "to": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:151",
          "toSocket": "777"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:152",
          "fromSocket": "786",
          "to": "Quest:15:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:178",
          "toSocket": "788"
        },
        {
          "from": "Quest:9:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:157",
          "fromSocket": "793",
          "to": "Quest:6:WolvenKit.RED4.Types.questAudioNodeDefinition:153",
          "toSocket": "791"
        },
        {
          "from": "Quest:15:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:178",
          "fromSocket": "800",
          "to": "Quest:7:WolvenKit.RED4.Types.questAudioNodeDefinition:154",
          "toSocket": "798"
        },
        {
          "from": "Quest:10:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:158",
          "fromSocket": "808",
          "to": "Quest:8:WolvenKit.RED4.Types.questConditionNodeDefinition:155",
          "toSocket": "806"
        },
        {
          "from": "Quest:16:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:179",
          "fromSocket": "810",
          "to": "Quest:8:WolvenKit.RED4.Types.questConditionNodeDefinition:155",
          "toSocket": "806"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questConditionNodeDefinition:155",
          "fromSocket": "811",
          "to": "Quest:10:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:158",
          "toSocket": "813"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questConditionNodeDefinition:155",
          "fromSocket": "814",
          "to": "Quest:9:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:157",
          "toSocket": "816"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:176",
          "fromSocket": "833",
          "to": "Quest:12:WolvenKit.RED4.Types.questAudioNodeDefinition:175",
          "toSocket": "831"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questAudioNodeDefinition:175",
          "fromSocket": "834",
          "to": "Quest:14:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:177",
          "toSocket": "836"
        }
      ]
    },
    {
      "id": "mod/quest/phases/gig/pride_alt_gig_combat.questphase.2.138",
      "label": "Inline Phase #138",
      "resource": "mod/quest/phases/gig/pride_alt_gig_combat.questphase",
      "layout": "saved",
      "nodes": [
        {
          "key": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "id": 0,
          "type": "questInputNodeDefinition",
          "label": "Entry: In1",
          "category": "entry",
          "x": -4423.84375,
          "y": -276.24999999999966,
          "inputs": [
            {
              "id": "854",
              "name": "CutDestination",
              "kind": "CutDestination"
            }
          ],
          "outputs": [
            {
              "id": "855",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "socketName": "In1"
          }
        },
        {
          "key": "Quest:1:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:2",
          "id": 2,
          "type": "questLogicalHubNodeDefinition",
          "label": "Logical Hub #2",
          "category": "other",
          "x": -4191.15625,
          "y": -295.24999999999966,
          "inputs": [
            {
              "id": "859",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "857",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "860",
              "name": "Out1",
              "kind": "Output"
            },
            {
              "id": "863",
              "name": "Out2",
              "kind": "Output"
            },
            {
              "id": "866",
              "name": "Out3",
              "kind": "Output"
            },
            {
              "id": "869",
              "name": "Out4",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 1,
            "outputSocketCount": 4
          }
        },
        {
          "key": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:10",
          "id": 10,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #10",
          "category": "condition",
          "x": -3950.46875,
          "y": -471.2499999999997,
          "inputs": [
            {
              "id": "874",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "862",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "875",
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
              "triggerAreaRef": "$/mod/gig_trigger_area_in/#arasaka_estate_trigger_areas_gig_trigger_area_in",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:3:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:11",
          "id": 11,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #11",
          "category": "other",
          "x": -3273.28125,
          "y": -546.2499999999998,
          "inputs": [
            {
              "id": "879",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "877",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "880",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_estate_patrol_state",
              "setExactValue": 1,
              "value": 1
            }
          }
        },
        {
          "key": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:12",
          "id": 12,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #12",
          "category": "condition",
          "x": -2896.09375,
          "y": -531.2499999999998,
          "inputs": [
            {
              "id": "886",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "882",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "887",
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
              "triggerAreaRef": "$/mod/gig_trigger_area_data_download/#arasaka_estate_trigger_areas_gig_trigger_area_data_download",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:5:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:13",
          "id": 13,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #13",
          "category": "other",
          "x": -2022.40625,
          "y": -546.2499999999998,
          "inputs": [
            {
              "id": "891",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "889",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "892",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_estate_patrol_state",
              "setExactValue": 1,
              "value": 2
            }
          }
        },
        {
          "key": "Quest:6:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:14",
          "id": 14,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #14",
          "category": "condition",
          "x": -1558.21875,
          "y": -531.2499999999998,
          "inputs": [
            {
              "id": "898",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "894",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "899",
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
              "triggerAreaRef": "$/mod/gig_trigger_area_data_shard/#arasaka_estate_trigger_areas_gig_trigger_area_data_shard",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:7:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:15",
          "id": 15,
          "type": "questFactsDBManagerNodeDefinition",
          "label": "Set Var Node Type #15",
          "category": "other",
          "x": -714.03125,
          "y": -546.2499999999999,
          "inputs": [
            {
              "id": "903",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "901",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "904",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "type": {
              "kind": "questSetVar_NodeType",
              "factName": "pride_estate_patrol_state",
              "setExactValue": 1,
              "value": 3
            }
          }
        },
        {
          "key": "Quest:8:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:100",
          "id": 100,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #100",
          "category": "condition",
          "x": -3801.46875,
          "y": -291.2499999999997,
          "inputs": [
            {
              "id": "909",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "865",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "910",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "factName": "pride_estate_patrol_state",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:9:WolvenKit.RED4.Types.questMiscAICommandNode:101",
          "id": 101,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #101",
          "category": "other",
          "x": -3401.78125,
          "y": -336.2499999999997,
          "inputs": [
            {
              "id": "917",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "912",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "918",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_1"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_1_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:10:WolvenKit.RED4.Types.questMiscAICommandNode:102",
          "id": 102,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #102",
          "category": "other",
          "x": -2809.09375,
          "y": -336.2499999999998,
          "inputs": [
            {
              "id": "925",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "920",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "926",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_2"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_2_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:11:WolvenKit.RED4.Types.questMiscAICommandNode:501",
          "id": 501,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #501",
          "category": "other",
          "x": -2150.90625,
          "y": -336.2499999999998,
          "inputs": [
            {
              "id": "933",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "928",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "934",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_6"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_6_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:12:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:103",
          "id": 103,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #103",
          "category": "condition",
          "x": -1579.71875,
          "y": -291.24999999999983,
          "inputs": [
            {
              "id": "939",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "936",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "940",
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
              "triggerAreaRef": "$/mod/gig_trigger_area_data_download/#arasaka_estate_trigger_areas_gig_trigger_area_data_download",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:13:WolvenKit.RED4.Types.questConditionNodeDefinition:104",
          "id": 104,
          "type": "questConditionNodeDefinition",
          "label": "Object Condition #104",
          "category": "condition",
          "x": -900.03125,
          "y": -291.2499999999999,
          "inputs": [
            {
              "id": "948",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "942",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "949",
              "name": "True",
              "kind": "Output"
            },
            {
              "id": "952",
              "name": "False",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questDevice_ConditionType",
                "deviceConditionFunction": "IsSystemInCombat",
                "deviceControllerClass": "SecuritySystemControllerPS",
                "functionParameters": [],
                "objectRef": "$/mod/system/#arasaka_estate_gig_pride_security_system"
              }
            }
          }
        },
        {
          "key": "Quest:14:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:105",
          "id": 105,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #105",
          "category": "condition",
          "x": -145.84375,
          "y": -329.24999999999994,
          "inputs": [
            {
              "id": "958",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "951",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "944",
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
          "key": "Quest:15:WolvenKit.RED4.Types.questMiscAICommandNode:106",
          "id": 106,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #106",
          "category": "other",
          "x": -279.34375,
          "y": -149.2499999999999,
          "inputs": [
            {
              "id": "960",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "954",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "961",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_1"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": null
          }
        },
        {
          "key": "Quest:16:WolvenKit.RED4.Types.questMiscAICommandNode:107",
          "id": 107,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #107",
          "category": "other",
          "x": 226.34375,
          "y": -149.24999999999994,
          "inputs": [
            {
              "id": "965",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "963",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "966",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_2"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": null
          }
        },
        {
          "key": "Quest:17:WolvenKit.RED4.Types.questMiscAICommandNode:505",
          "id": 505,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #505",
          "category": "other",
          "x": 732.03125,
          "y": -149.25,
          "inputs": [
            {
              "id": "970",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "968",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "971",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_6"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": null
          }
        },
        {
          "key": "Quest:18:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:108",
          "id": 108,
          "type": "questLogicalHubNodeDefinition",
          "label": "Logical Hub #108",
          "category": "other",
          "x": 1237.71875,
          "y": -126.75,
          "inputs": [
            {
              "id": "975",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "973",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "976",
              "name": "Out1",
              "kind": "Output"
            },
            {
              "id": "979",
              "name": "Out2",
              "kind": "Output"
            },
            {
              "id": "982",
              "name": "Out3",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 1,
            "outputSocketCount": 3
          }
        },
        {
          "key": "Quest:19:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:109",
          "id": 109,
          "type": "questUseWorkspotNodeDefinition",
          "label": "Use Workspot #109",
          "category": "other",
          "x": 1478.40625,
          "y": -426.75,
          "inputs": [
            {
              "id": "987",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "978",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "988",
              "name": "Success",
              "kind": "Output"
            },
            {
              "id": "989",
              "name": "Work Started",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_1"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "paramsV1": {
              "kind": "questUseWorkspotParamsV1",
              "changeWorkspot": 1,
              "continueInCombat": 0,
              "dangleResetSimulation": 0,
              "enableIdleMode": 0,
              "entryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "entryTag": "None",
              "exitAnimName": "None",
              "exitEntryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "finishAnimation": 1,
              "forceEntryAnimName": "None",
              "function": "UseWorkspot",
              "instant": 0,
              "isPlayer": 0,
              "isWorkspotInfinite": 0,
              "jumpToEntry": 0,
              "maxAnimTimeLimit": 0,
              "meshDissolvingEnabled": 1,
              "movementType": "Walk",
              "playerParams": {
                "kind": "questUseWorkspotPlayerParams",
                "applyCameraParams": 0,
                "cameraSettings": {
                  "kind": "gameTier3CameraSettings",
                  "pitchBottomLimit": 45,
                  "pitchSpeedMultiplier": 1,
                  "pitchTopLimit": 60,
                  "yawLeftLimit": 60,
                  "yawRightLimit": 60,
                  "yawSpeedMultiplier": 1
                },
                "cameraUseTrajectorySpace": 1,
                "emptyHands": 0,
                "parallaxSpace": "Trajectory",
                "parallaxWeight": 1,
                "tier": "Tier3",
                "vehicleProceduralCameraWeight": 1
              },
              "repeatCommandOnInterrupt": 1,
              "teleport": 0,
              "workExcludedGestures": [],
              "workspotNode": "$/mod/enemy_1/#arasaka_estate_gig_enemy_1_extra_a"
            }
          }
        },
        {
          "key": "Quest:20:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:110",
          "id": 110,
          "type": "questUseWorkspotNodeDefinition",
          "label": "Use Workspot #110",
          "category": "other",
          "x": 1478.40625,
          "y": -171.75,
          "inputs": [
            {
              "id": "994",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "981",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "995",
              "name": "Success",
              "kind": "Output"
            },
            {
              "id": "996",
              "name": "Work Started",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_2"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "paramsV1": {
              "kind": "questUseWorkspotParamsV1",
              "changeWorkspot": 1,
              "continueInCombat": 0,
              "dangleResetSimulation": 0,
              "enableIdleMode": 0,
              "entryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "entryTag": "None",
              "exitAnimName": "None",
              "exitEntryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "finishAnimation": 1,
              "forceEntryAnimName": "None",
              "function": "UseWorkspot",
              "instant": 0,
              "isPlayer": 0,
              "isWorkspotInfinite": 0,
              "jumpToEntry": 0,
              "maxAnimTimeLimit": 0,
              "meshDissolvingEnabled": 1,
              "movementType": "Walk",
              "playerParams": {
                "kind": "questUseWorkspotPlayerParams",
                "applyCameraParams": 0,
                "cameraSettings": {
                  "kind": "gameTier3CameraSettings",
                  "pitchBottomLimit": 45,
                  "pitchSpeedMultiplier": 1,
                  "pitchTopLimit": 60,
                  "yawLeftLimit": 60,
                  "yawRightLimit": 60,
                  "yawSpeedMultiplier": 1
                },
                "cameraUseTrajectorySpace": 1,
                "emptyHands": 0,
                "parallaxSpace": "Trajectory",
                "parallaxWeight": 1,
                "tier": "Tier3",
                "vehicleProceduralCameraWeight": 1
              },
              "repeatCommandOnInterrupt": 1,
              "teleport": 0,
              "workExcludedGestures": [],
              "workspotNode": "$/mod/enemy_2/#arasaka_estate_gig_enemy_2_extra_a"
            }
          }
        },
        {
          "key": "Quest:21:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:506",
          "id": 506,
          "type": "questUseWorkspotNodeDefinition",
          "label": "Use Workspot #506",
          "category": "other",
          "x": 1478.40625,
          "y": 83.25,
          "inputs": [
            {
              "id": "1001",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "984",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1002",
              "name": "Success",
              "kind": "Output"
            },
            {
              "id": "1003",
              "name": "Work Started",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_6"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "paramsV1": {
              "kind": "questUseWorkspotParamsV1",
              "changeWorkspot": 1,
              "continueInCombat": 0,
              "dangleResetSimulation": 0,
              "enableIdleMode": 0,
              "entryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "entryTag": "None",
              "exitAnimName": "None",
              "exitEntryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "finishAnimation": 1,
              "forceEntryAnimName": "None",
              "function": "UseWorkspot",
              "instant": 0,
              "isPlayer": 0,
              "isWorkspotInfinite": 0,
              "jumpToEntry": 0,
              "maxAnimTimeLimit": 0,
              "meshDissolvingEnabled": 1,
              "movementType": "Walk",
              "playerParams": {
                "kind": "questUseWorkspotPlayerParams",
                "applyCameraParams": 0,
                "cameraSettings": {
                  "kind": "gameTier3CameraSettings",
                  "pitchBottomLimit": 45,
                  "pitchSpeedMultiplier": 1,
                  "pitchTopLimit": 60,
                  "yawLeftLimit": 60,
                  "yawRightLimit": 60,
                  "yawSpeedMultiplier": 1
                },
                "cameraUseTrajectorySpace": 1,
                "emptyHands": 0,
                "parallaxSpace": "Trajectory",
                "parallaxWeight": 1,
                "tier": "Tier3",
                "vehicleProceduralCameraWeight": 1
              },
              "repeatCommandOnInterrupt": 1,
              "teleport": 0,
              "workExcludedGestures": [],
              "workspotNode": "$/mod/enemy_6/#arasaka_estate_gig_enemy_6_extra_b"
            }
          }
        },
        {
          "key": "Quest:22:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:111",
          "id": 111,
          "type": "questLogicalAndNodeDefinition",
          "label": "Logical And #111",
          "category": "other",
          "x": 2059.59375,
          "y": -146.25000000000006,
          "inputs": [
            {
              "id": "1007",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "991",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "998",
              "name": "In2",
              "kind": "Input"
            },
            {
              "id": "1005",
              "name": "In3",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1008",
              "name": "Out1",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 3,
            "outputSocketCount": 1
          }
        },
        {
          "key": "Quest:23:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:112",
          "id": 112,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #112",
          "category": "condition",
          "x": 2566.28125,
          "y": -134.2500000000001,
          "inputs": [
            {
              "id": "1014",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1010",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1015",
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
                "seconds": 20
              }
            }
          }
        },
        {
          "key": "Quest:24:WolvenKit.RED4.Types.questMiscAICommandNode:118",
          "id": 118,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #118",
          "category": "other",
          "x": 2938.46875,
          "y": -179.2500000000001,
          "inputs": [
            {
              "id": "1022",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1017",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1023",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_1"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_1_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:25:WolvenKit.RED4.Types.questMiscAICommandNode:119",
          "id": 119,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #119",
          "category": "other",
          "x": 3444.15625,
          "y": -179.2500000000001,
          "inputs": [
            {
              "id": "1030",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1025",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1031",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_2"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_2_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:26:WolvenKit.RED4.Types.questMiscAICommandNode:510",
          "id": 510,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #510",
          "category": "other",
          "x": 3949.84375,
          "y": -179.2500000000001,
          "inputs": [
            {
              "id": "1038",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1033",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1039",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_6"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_6_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:27:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:200",
          "id": 200,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #200",
          "category": "condition",
          "x": -3801.46875,
          "y": -111.24999999999972,
          "inputs": [
            {
              "id": "1043",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "868",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1044",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "factName": "pride_estate_patrol_state",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:28:WolvenKit.RED4.Types.questMiscAICommandNode:201",
          "id": 201,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #201",
          "category": "other",
          "x": -3401.78125,
          "y": -66.24999999999977,
          "inputs": [
            {
              "id": "1051",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1046",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1052",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_3"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_3_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:29:WolvenKit.RED4.Types.questMiscAICommandNode:601",
          "id": 601,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #601",
          "category": "other",
          "x": -2809.09375,
          "y": -66.24999999999977,
          "inputs": [
            {
              "id": "1059",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1054",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1060",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_12"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_12_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:30:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:202",
          "id": 202,
          "type": "questPauseConditionNodeDefinition",
          "label": "Trigger Condition #202",
          "category": "condition",
          "x": -2216.40625,
          "y": -21.249999999999773,
          "inputs": [
            {
              "id": "1065",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1062",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1066",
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
              "triggerAreaRef": "$/mod/gig_trigger_area_data_shard/#arasaka_estate_trigger_areas_gig_trigger_area_data_shard",
              "type": "IsInside"
            }
          }
        },
        {
          "key": "Quest:31:WolvenKit.RED4.Types.questConditionNodeDefinition:203",
          "id": 203,
          "type": "questConditionNodeDefinition",
          "label": "Object Condition #203",
          "category": "condition",
          "x": -1550.21875,
          "y": -21.249999999999886,
          "inputs": [
            {
              "id": "1074",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1068",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1075",
              "name": "True",
              "kind": "Output"
            },
            {
              "id": "1078",
              "name": "False",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questObjectCondition",
              "type": {
                "kind": "questDevice_ConditionType",
                "deviceConditionFunction": "IsSystemInCombat",
                "deviceControllerClass": "SecuritySystemControllerPS",
                "functionParameters": [],
                "objectRef": "$/mod/system/#arasaka_estate_gig_pride_security_system"
              }
            }
          }
        },
        {
          "key": "Quest:32:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:204",
          "id": 204,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #204",
          "category": "condition",
          "x": -709.03125,
          "y": -40.249999999999886,
          "inputs": [
            {
              "id": "1084",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1077",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1070",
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
          "key": "Quest:33:WolvenKit.RED4.Types.questMiscAICommandNode:205",
          "id": 205,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #205",
          "category": "other",
          "x": -842.53125,
          "y": 139.7500000000001,
          "inputs": [
            {
              "id": "1086",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1080",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1087",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_3"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": null
          }
        },
        {
          "key": "Quest:34:WolvenKit.RED4.Types.questMiscAICommandNode:605",
          "id": 605,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #605",
          "category": "other",
          "x": -279.34375,
          "y": 139.7500000000001,
          "inputs": [
            {
              "id": "1091",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1089",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1092",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_12"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": null
          }
        },
        {
          "key": "Quest:35:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:113",
          "id": 113,
          "type": "questLogicalHubNodeDefinition",
          "label": "Logical Hub #113",
          "category": "other",
          "x": 358.84375,
          "y": 169.75,
          "inputs": [
            {
              "id": "1096",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1094",
              "name": "In1",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1097",
              "name": "Out1",
              "kind": "Output"
            },
            {
              "id": "1100",
              "name": "Out2",
              "kind": "Output"
            }
          ],
          "properties": {
            "inputSocketCount": 1,
            "outputSocketCount": 2
          }
        },
        {
          "key": "Quest:36:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:206",
          "id": 206,
          "type": "questUseWorkspotNodeDefinition",
          "label": "Use Workspot #206",
          "category": "other",
          "x": 760.53125,
          "y": 117.25,
          "inputs": [
            {
              "id": "1105",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1099",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1106",
              "name": "Success",
              "kind": "Output"
            },
            {
              "id": "1107",
              "name": "Work Started",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_3"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "paramsV1": {
              "kind": "questUseWorkspotParamsV1",
              "changeWorkspot": 1,
              "continueInCombat": 0,
              "dangleResetSimulation": 0,
              "enableIdleMode": 0,
              "entryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "entryTag": "None",
              "exitAnimName": "None",
              "exitEntryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "finishAnimation": 1,
              "forceEntryAnimName": "None",
              "function": "UseWorkspot",
              "instant": 0,
              "isPlayer": 0,
              "isWorkspotInfinite": 0,
              "jumpToEntry": 0,
              "maxAnimTimeLimit": 0,
              "meshDissolvingEnabled": 1,
              "movementType": "Walk",
              "playerParams": {
                "kind": "questUseWorkspotPlayerParams",
                "applyCameraParams": 0,
                "cameraSettings": {
                  "kind": "gameTier3CameraSettings",
                  "pitchBottomLimit": 45,
                  "pitchSpeedMultiplier": 1,
                  "pitchTopLimit": 60,
                  "yawLeftLimit": 60,
                  "yawRightLimit": 60,
                  "yawSpeedMultiplier": 1
                },
                "cameraUseTrajectorySpace": 1,
                "emptyHands": 0,
                "parallaxSpace": "Trajectory",
                "parallaxWeight": 1,
                "tier": "Tier3",
                "vehicleProceduralCameraWeight": 1
              },
              "repeatCommandOnInterrupt": 1,
              "teleport": 0,
              "workExcludedGestures": [],
              "workspotNode": "$/mod/enemy_3/#arasaka_estate_gig_enemy_3_extra_b"
            }
          }
        },
        {
          "key": "Quest:37:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:606",
          "id": 606,
          "type": "questUseWorkspotNodeDefinition",
          "label": "Use Workspot #606",
          "category": "other",
          "x": 757.53125,
          "y": 372.25,
          "inputs": [
            {
              "id": "1112",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1102",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1113",
              "name": "Success",
              "kind": "Output"
            },
            {
              "id": "1114",
              "name": "Work Started",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_12"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "paramsV1": {
              "kind": "questUseWorkspotParamsV1",
              "changeWorkspot": 1,
              "continueInCombat": 0,
              "dangleResetSimulation": 0,
              "enableIdleMode": 0,
              "entryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "entryTag": "None",
              "exitAnimName": "None",
              "exitEntryId": {
                "kind": "workWorkEntryId",
                "id": 4294967295
              },
              "finishAnimation": 1,
              "forceEntryAnimName": "None",
              "function": "UseWorkspot",
              "instant": 0,
              "isPlayer": 0,
              "isWorkspotInfinite": 0,
              "jumpToEntry": 0,
              "maxAnimTimeLimit": 0,
              "meshDissolvingEnabled": 1,
              "movementType": "Walk",
              "playerParams": {
                "kind": "questUseWorkspotPlayerParams",
                "applyCameraParams": 0,
                "cameraSettings": {
                  "kind": "gameTier3CameraSettings",
                  "pitchBottomLimit": 45,
                  "pitchSpeedMultiplier": 1,
                  "pitchTopLimit": 60,
                  "yawLeftLimit": 60,
                  "yawRightLimit": 60,
                  "yawSpeedMultiplier": 1
                },
                "cameraUseTrajectorySpace": 1,
                "emptyHands": 0,
                "parallaxSpace": "Trajectory",
                "parallaxWeight": 1,
                "tier": "Tier3",
                "vehicleProceduralCameraWeight": 1
              },
              "repeatCommandOnInterrupt": 1,
              "teleport": 0,
              "workExcludedGestures": [],
              "workspotNode": "$/mod/enemy_12/#arasaka_estate_gig_enemy_12_extra_a"
            }
          }
        },
        {
          "key": "Quest:38:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:116",
          "id": 116,
          "type": "questLogicalAndNodeDefinition",
          "label": "Logical And #116",
          "category": "other",
          "x": 1237.71875,
          "y": 339.25,
          "inputs": [
            {
              "id": "1118",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1109",
              "name": "In1",
              "kind": "Input"
            },
            {
              "id": "1116",
              "name": "In2",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1119",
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
          "key": "Quest:39:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:207",
          "id": 207,
          "type": "questPauseConditionNodeDefinition",
          "label": "Time Condition #207",
          "category": "condition",
          "x": 1583.40625,
          "y": 337.75,
          "inputs": [
            {
              "id": "1125",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1121",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1126",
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
                "seconds": 20
              }
            }
          }
        },
        {
          "key": "Quest:40:WolvenKit.RED4.Types.questMiscAICommandNode:210",
          "id": 210,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #210",
          "category": "other",
          "x": 1927.09375,
          "y": 292.75,
          "inputs": [
            {
              "id": "1133",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1128",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1134",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_3"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_3_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:41:WolvenKit.RED4.Types.questMiscAICommandNode:610",
          "id": 610,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #610",
          "category": "other",
          "x": 2432.78125,
          "y": 292.7499999999999,
          "inputs": [
            {
              "id": "1141",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1136",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1142",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_12"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_12_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        },
        {
          "key": "Quest:42:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:300",
          "id": 300,
          "type": "questPauseConditionNodeDefinition",
          "label": "Facts Db Condition #300",
          "category": "condition",
          "x": -3801.46875,
          "y": 68.75000000000034,
          "inputs": [
            {
              "id": "1146",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "871",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1147",
              "name": "Out",
              "kind": "Output"
            }
          ],
          "properties": {
            "condition": {
              "kind": "questFactsDBCondition",
              "type": {
                "kind": "questVarComparison_ConditionType",
                "comparisonType": "GreaterOrEqual",
                "factName": "pride_estate_patrol_state",
                "value": 1
              }
            }
          }
        },
        {
          "key": "Quest:43:WolvenKit.RED4.Types.questMiscAICommandNode:301",
          "id": 301,
          "type": "questMiscAICommandNode",
          "label": "Misc Aicommand Node #301",
          "category": "other",
          "x": -3401.78125,
          "y": 203.75000000000023,
          "inputs": [
            {
              "id": "1154",
              "name": "CutDestination",
              "kind": "CutDestination"
            },
            {
              "id": "1149",
              "name": "In",
              "kind": "Input"
            }
          ],
          "outputs": [
            {
              "id": "1155",
              "name": "Success",
              "kind": "Output"
            }
          ],
          "properties": {
            "entityReference": {
              "kind": "gameEntityReference",
              "dynamicEntityUniqueName": "None",
              "names": [
                "entry_5"
              ],
              "reference": "$/mod/arasaka_estate_npcs/#arasaka_estate_gig_enemies_general",
              "sceneActorContextName": "None",
              "slotName": "None",
              "type": "EntityRef"
            },
            "function": "AIClearRoleCommandParams",
            "params": {
              "kind": "AIAssignRoleCommandParams",
              "role": {
                "kind": "AIPatrolRole",
                "alertedPathParams": null,
                "alertedRadius": 0,
                "alertedSpots": null,
                "forceAlerted": 0,
                "pathParams": {
                  "kind": "AIPatrolPathParameters",
                  "continuationPolicy": "FromNextControlPoint",
                  "isBackAndForth": 1,
                  "isInfinite": 1,
                  "movementType": "Walk",
                  "numberOfLoops": 1,
                  "path": "$/mod/patrols/#arasaka_estate_gig_enemy_5_patrol_1",
                  "patrolAction": "PatrolActions.DefaultPatrolAction",
                  "patrolWithWeapon": 1,
                  "sortPatrolPoints": 1,
                  "startFromClosestPoint": 1
                }
              }
            }
          }
        }
      ],
      "edges": [
        {
          "from": "Quest:0:WolvenKit.RED4.Types.questInputNodeDefinition:0",
          "fromSocket": "855",
          "to": "Quest:1:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:2",
          "toSocket": "857"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:2",
          "fromSocket": "860",
          "to": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:10",
          "toSocket": "862"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:2",
          "fromSocket": "863",
          "to": "Quest:8:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:100",
          "toSocket": "865"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:2",
          "fromSocket": "866",
          "to": "Quest:27:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:200",
          "toSocket": "868"
        },
        {
          "from": "Quest:1:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:2",
          "fromSocket": "869",
          "to": "Quest:42:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:300",
          "toSocket": "871"
        },
        {
          "from": "Quest:2:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:10",
          "fromSocket": "875",
          "to": "Quest:3:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:11",
          "toSocket": "877"
        },
        {
          "from": "Quest:3:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:11",
          "fromSocket": "880",
          "to": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:12",
          "toSocket": "882"
        },
        {
          "from": "Quest:4:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:12",
          "fromSocket": "887",
          "to": "Quest:5:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:13",
          "toSocket": "889"
        },
        {
          "from": "Quest:5:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:13",
          "fromSocket": "892",
          "to": "Quest:6:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:14",
          "toSocket": "894"
        },
        {
          "from": "Quest:6:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:14",
          "fromSocket": "899",
          "to": "Quest:7:WolvenKit.RED4.Types.questFactsDBManagerNodeDefinition:15",
          "toSocket": "901"
        },
        {
          "from": "Quest:8:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:100",
          "fromSocket": "910",
          "to": "Quest:9:WolvenKit.RED4.Types.questMiscAICommandNode:101",
          "toSocket": "912"
        },
        {
          "from": "Quest:9:WolvenKit.RED4.Types.questMiscAICommandNode:101",
          "fromSocket": "918",
          "to": "Quest:10:WolvenKit.RED4.Types.questMiscAICommandNode:102",
          "toSocket": "920"
        },
        {
          "from": "Quest:10:WolvenKit.RED4.Types.questMiscAICommandNode:102",
          "fromSocket": "926",
          "to": "Quest:11:WolvenKit.RED4.Types.questMiscAICommandNode:501",
          "toSocket": "928"
        },
        {
          "from": "Quest:11:WolvenKit.RED4.Types.questMiscAICommandNode:501",
          "fromSocket": "934",
          "to": "Quest:12:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:103",
          "toSocket": "936"
        },
        {
          "from": "Quest:12:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:103",
          "fromSocket": "940",
          "to": "Quest:13:WolvenKit.RED4.Types.questConditionNodeDefinition:104",
          "toSocket": "942"
        },
        {
          "from": "Quest:14:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:105",
          "fromSocket": "944",
          "to": "Quest:13:WolvenKit.RED4.Types.questConditionNodeDefinition:104",
          "toSocket": "942"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questConditionNodeDefinition:104",
          "fromSocket": "949",
          "to": "Quest:14:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:105",
          "toSocket": "951"
        },
        {
          "from": "Quest:13:WolvenKit.RED4.Types.questConditionNodeDefinition:104",
          "fromSocket": "952",
          "to": "Quest:15:WolvenKit.RED4.Types.questMiscAICommandNode:106",
          "toSocket": "954"
        },
        {
          "from": "Quest:15:WolvenKit.RED4.Types.questMiscAICommandNode:106",
          "fromSocket": "961",
          "to": "Quest:16:WolvenKit.RED4.Types.questMiscAICommandNode:107",
          "toSocket": "963"
        },
        {
          "from": "Quest:16:WolvenKit.RED4.Types.questMiscAICommandNode:107",
          "fromSocket": "966",
          "to": "Quest:17:WolvenKit.RED4.Types.questMiscAICommandNode:505",
          "toSocket": "968"
        },
        {
          "from": "Quest:17:WolvenKit.RED4.Types.questMiscAICommandNode:505",
          "fromSocket": "971",
          "to": "Quest:18:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:108",
          "toSocket": "973"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:108",
          "fromSocket": "976",
          "to": "Quest:19:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:109",
          "toSocket": "978"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:108",
          "fromSocket": "979",
          "to": "Quest:20:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:110",
          "toSocket": "981"
        },
        {
          "from": "Quest:18:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:108",
          "fromSocket": "982",
          "to": "Quest:21:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:506",
          "toSocket": "984"
        },
        {
          "from": "Quest:19:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:109",
          "fromSocket": "989",
          "to": "Quest:22:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:111",
          "toSocket": "991"
        },
        {
          "from": "Quest:20:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:110",
          "fromSocket": "996",
          "to": "Quest:22:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:111",
          "toSocket": "998"
        },
        {
          "from": "Quest:21:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:506",
          "fromSocket": "1003",
          "to": "Quest:22:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:111",
          "toSocket": "1005"
        },
        {
          "from": "Quest:22:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:111",
          "fromSocket": "1008",
          "to": "Quest:23:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:112",
          "toSocket": "1010"
        },
        {
          "from": "Quest:23:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:112",
          "fromSocket": "1015",
          "to": "Quest:24:WolvenKit.RED4.Types.questMiscAICommandNode:118",
          "toSocket": "1017"
        },
        {
          "from": "Quest:24:WolvenKit.RED4.Types.questMiscAICommandNode:118",
          "fromSocket": "1023",
          "to": "Quest:25:WolvenKit.RED4.Types.questMiscAICommandNode:119",
          "toSocket": "1025"
        },
        {
          "from": "Quest:25:WolvenKit.RED4.Types.questMiscAICommandNode:119",
          "fromSocket": "1031",
          "to": "Quest:26:WolvenKit.RED4.Types.questMiscAICommandNode:510",
          "toSocket": "1033"
        },
        {
          "from": "Quest:27:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:200",
          "fromSocket": "1044",
          "to": "Quest:28:WolvenKit.RED4.Types.questMiscAICommandNode:201",
          "toSocket": "1046"
        },
        {
          "from": "Quest:28:WolvenKit.RED4.Types.questMiscAICommandNode:201",
          "fromSocket": "1052",
          "to": "Quest:29:WolvenKit.RED4.Types.questMiscAICommandNode:601",
          "toSocket": "1054"
        },
        {
          "from": "Quest:29:WolvenKit.RED4.Types.questMiscAICommandNode:601",
          "fromSocket": "1060",
          "to": "Quest:30:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:202",
          "toSocket": "1062"
        },
        {
          "from": "Quest:30:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:202",
          "fromSocket": "1066",
          "to": "Quest:31:WolvenKit.RED4.Types.questConditionNodeDefinition:203",
          "toSocket": "1068"
        },
        {
          "from": "Quest:32:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:204",
          "fromSocket": "1070",
          "to": "Quest:31:WolvenKit.RED4.Types.questConditionNodeDefinition:203",
          "toSocket": "1068"
        },
        {
          "from": "Quest:31:WolvenKit.RED4.Types.questConditionNodeDefinition:203",
          "fromSocket": "1075",
          "to": "Quest:32:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:204",
          "toSocket": "1077"
        },
        {
          "from": "Quest:31:WolvenKit.RED4.Types.questConditionNodeDefinition:203",
          "fromSocket": "1078",
          "to": "Quest:33:WolvenKit.RED4.Types.questMiscAICommandNode:205",
          "toSocket": "1080"
        },
        {
          "from": "Quest:33:WolvenKit.RED4.Types.questMiscAICommandNode:205",
          "fromSocket": "1087",
          "to": "Quest:34:WolvenKit.RED4.Types.questMiscAICommandNode:605",
          "toSocket": "1089"
        },
        {
          "from": "Quest:34:WolvenKit.RED4.Types.questMiscAICommandNode:605",
          "fromSocket": "1092",
          "to": "Quest:35:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:113",
          "toSocket": "1094"
        },
        {
          "from": "Quest:35:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:113",
          "fromSocket": "1097",
          "to": "Quest:36:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:206",
          "toSocket": "1099"
        },
        {
          "from": "Quest:35:WolvenKit.RED4.Types.questLogicalHubNodeDefinition:113",
          "fromSocket": "1100",
          "to": "Quest:37:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:606",
          "toSocket": "1102"
        },
        {
          "from": "Quest:36:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:206",
          "fromSocket": "1107",
          "to": "Quest:38:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:116",
          "toSocket": "1109"
        },
        {
          "from": "Quest:37:WolvenKit.RED4.Types.questUseWorkspotNodeDefinition:606",
          "fromSocket": "1114",
          "to": "Quest:38:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:116",
          "toSocket": "1116"
        },
        {
          "from": "Quest:38:WolvenKit.RED4.Types.questLogicalAndNodeDefinition:116",
          "fromSocket": "1119",
          "to": "Quest:39:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:207",
          "toSocket": "1121"
        },
        {
          "from": "Quest:39:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:207",
          "fromSocket": "1126",
          "to": "Quest:40:WolvenKit.RED4.Types.questMiscAICommandNode:210",
          "toSocket": "1128"
        },
        {
          "from": "Quest:40:WolvenKit.RED4.Types.questMiscAICommandNode:210",
          "fromSocket": "1134",
          "to": "Quest:41:WolvenKit.RED4.Types.questMiscAICommandNode:610",
          "toSocket": "1136"
        },
        {
          "from": "Quest:42:WolvenKit.RED4.Types.questPauseConditionNodeDefinition:300",
          "fromSocket": "1147",
          "to": "Quest:43:WolvenKit.RED4.Types.questMiscAICommandNode:301",
          "toSocket": "1149"
        }
      ]
    }
  ]
};
