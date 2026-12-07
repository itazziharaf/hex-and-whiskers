gdjs.CongratsCode = {};
gdjs.CongratsCode.localVariables = [];
gdjs.CongratsCode.idToCallbackMap = new Map();
gdjs.CongratsCode.GDNewTextObjects1= [];
gdjs.CongratsCode.GDNewTextObjects2= [];
gdjs.CongratsCode.GDNewText2Objects1= [];
gdjs.CongratsCode.GDNewText2Objects2= [];


gdjs.CongratsCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.CongratsCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs.CongratsCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.CongratsCode.GDNewTextObjects1[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.CongratsCode.GDNewText2Objects1);
{for(var i = 0, len = gdjs.CongratsCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.CongratsCode.GDNewText2Objects1[i].setCenterPositionInScene(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0),gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) + 120);
}
}
}

}


};

gdjs.CongratsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.CongratsCode.GDNewTextObjects1.length = 0;
gdjs.CongratsCode.GDNewTextObjects2.length = 0;
gdjs.CongratsCode.GDNewText2Objects1.length = 0;
gdjs.CongratsCode.GDNewText2Objects2.length = 0;

gdjs.CongratsCode.eventsList0(runtimeScene);
gdjs.CongratsCode.GDNewTextObjects1.length = 0;
gdjs.CongratsCode.GDNewTextObjects2.length = 0;
gdjs.CongratsCode.GDNewText2Objects1.length = 0;
gdjs.CongratsCode.GDNewText2Objects2.length = 0;


return;

}

gdjs['CongratsCode'] = gdjs.CongratsCode;
