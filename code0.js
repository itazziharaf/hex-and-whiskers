gdjs.Test_32SceneCode = {};
gdjs.Test_32SceneCode.localVariables = [];
gdjs.Test_32SceneCode.idToCallbackMap = new Map();
gdjs.Test_32SceneCode.GDPlayerObjects1= [];
gdjs.Test_32SceneCode.GDPlayerObjects2= [];
gdjs.Test_32SceneCode.GDPlayerObjects3= [];
gdjs.Test_32SceneCode.GDpotionObjects1= [];
gdjs.Test_32SceneCode.GDpotionObjects2= [];
gdjs.Test_32SceneCode.GDpotionObjects3= [];
gdjs.Test_32SceneCode.GDEnemyObjects1= [];
gdjs.Test_32SceneCode.GDEnemyObjects2= [];
gdjs.Test_32SceneCode.GDEnemyObjects3= [];
gdjs.Test_32SceneCode.GDBackgroundObjects1= [];
gdjs.Test_32SceneCode.GDBackgroundObjects2= [];
gdjs.Test_32SceneCode.GDBackgroundObjects3= [];
gdjs.Test_32SceneCode.GDTilemapObjects1= [];
gdjs.Test_32SceneCode.GDTilemapObjects2= [];
gdjs.Test_32SceneCode.GDTilemapObjects3= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects1= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects2= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects3= [];
gdjs.Test_32SceneCode.GDSlugObjects1= [];
gdjs.Test_32SceneCode.GDSlugObjects2= [];
gdjs.Test_32SceneCode.GDSlugObjects3= [];
gdjs.Test_32SceneCode.GDLeftObjects1= [];
gdjs.Test_32SceneCode.GDLeftObjects2= [];
gdjs.Test_32SceneCode.GDLeftObjects3= [];
gdjs.Test_32SceneCode.GDRightObjects1= [];
gdjs.Test_32SceneCode.GDRightObjects2= [];
gdjs.Test_32SceneCode.GDRightObjects3= [];
gdjs.Test_32SceneCode.GDsludge_9595leftObjects1= [];
gdjs.Test_32SceneCode.GDsludge_9595leftObjects2= [];
gdjs.Test_32SceneCode.GDsludge_9595leftObjects3= [];
gdjs.Test_32SceneCode.GDsludge_9595rightObjects1= [];
gdjs.Test_32SceneCode.GDsludge_9595rightObjects2= [];
gdjs.Test_32SceneCode.GDsludge_9595rightObjects3= [];
gdjs.Test_32SceneCode.GDMagicObjects1= [];
gdjs.Test_32SceneCode.GDMagicObjects2= [];
gdjs.Test_32SceneCode.GDMagicObjects3= [];
gdjs.Test_32SceneCode.GDMagic2Objects1= [];
gdjs.Test_32SceneCode.GDMagic2Objects2= [];
gdjs.Test_32SceneCode.GDMagic2Objects3= [];
gdjs.Test_32SceneCode.GDStarSparksObjects1= [];
gdjs.Test_32SceneCode.GDStarSparksObjects2= [];
gdjs.Test_32SceneCode.GDStarSparksObjects3= [];
gdjs.Test_32SceneCode.GDdoorObjects1= [];
gdjs.Test_32SceneCode.GDdoorObjects2= [];
gdjs.Test_32SceneCode.GDdoorObjects3= [];
gdjs.Test_32SceneCode.GDNewTextObjects1= [];
gdjs.Test_32SceneCode.GDNewTextObjects2= [];
gdjs.Test_32SceneCode.GDNewTextObjects3= [];
gdjs.Test_32SceneCode.GDNewText2Objects1= [];
gdjs.Test_32SceneCode.GDNewText2Objects2= [];
gdjs.Test_32SceneCode.GDNewText2Objects3= [];


gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDpotionObjects1Objects = Hashtable.newFrom({"potion": gdjs.Test_32SceneCode.GDpotionObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDMagic2Objects1Objects = Hashtable.newFrom({"Magic2": gdjs.Test_32SceneCode.GDMagic2Objects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlugObjects2Objects = Hashtable.newFrom({"Slug": gdjs.Test_32SceneCode.GDSlugObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDsludge_95959595leftObjects2Objects = Hashtable.newFrom({"sludge_left": gdjs.Test_32SceneCode.GDsludge_9595leftObjects2});
gdjs.Test_32SceneCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDSlugObjects2 */
gdjs.copyArray(runtimeScene.getObjects("sludge_left"), gdjs.Test_32SceneCode.GDsludge_9595leftObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlugObjects2Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDsludge_95959595leftObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlugObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlugObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlugObjects2[i].returnVariable(gdjs.Test_32SceneCode.GDSlugObjects2[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlugObjects1Objects = Hashtable.newFrom({"Slug": gdjs.Test_32SceneCode.GDSlugObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDsludge_95959595rightObjects1Objects = Hashtable.newFrom({"sludge_right": gdjs.Test_32SceneCode.GDsludge_9595rightObjects1});
gdjs.Test_32SceneCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDSlugObjects1 */
gdjs.copyArray(runtimeScene.getObjects("sludge_right"), gdjs.Test_32SceneCode.GDsludge_9595rightObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlugObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDsludge_95959595rightObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlugObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlugObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlugObjects1[i].returnVariable(gdjs.Test_32SceneCode.GDSlugObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Test_32SceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Slug"), gdjs.Test_32SceneCode.GDSlugObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDSlugObjects2.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDSlugObjects2[i].getVariableString(gdjs.Test_32SceneCode.GDSlugObjects2[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDSlugObjects2[k] = gdjs.Test_32SceneCode.GDSlugObjects2[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDSlugObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlugObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlugObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlugObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlugObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlugObjects2[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slug"), gdjs.Test_32SceneCode.GDSlugObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDSlugObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDSlugObjects1[i].getVariableString(gdjs.Test_32SceneCode.GDSlugObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDSlugObjects1[k] = gdjs.Test_32SceneCode.GDSlugObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDSlugObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlugObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlugObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlugObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlugObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlugObjects1[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Test_32SceneCode.GDEnemyObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDLeftObjects2Objects = Hashtable.newFrom({"Left": gdjs.Test_32SceneCode.GDLeftObjects2});
gdjs.Test_32SceneCode.eventsList3 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects2 */
/* Reuse gdjs.Test_32SceneCode.GDLeftObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects2Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDLeftObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects2[i].returnVariable(gdjs.Test_32SceneCode.GDEnemyObjects2[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Test_32SceneCode.GDEnemyObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDRightObjects1Objects = Hashtable.newFrom({"Right": gdjs.Test_32SceneCode.GDRightObjects1});
gdjs.Test_32SceneCode.eventsList4 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects1 */
/* Reuse gdjs.Test_32SceneCode.GDRightObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDRightObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects1[i].returnVariable(gdjs.Test_32SceneCode.GDEnemyObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Test_32SceneCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Test_32SceneCode.GDEnemyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDEnemyObjects2.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDEnemyObjects2[i].getVariableString(gdjs.Test_32SceneCode.GDEnemyObjects2[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDEnemyObjects2[k] = gdjs.Test_32SceneCode.GDEnemyObjects2[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDEnemyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Left"), gdjs.Test_32SceneCode.GDLeftObjects2);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects2[i].addForceTowardObject((gdjs.Test_32SceneCode.GDLeftObjects2.length !== 0 ? gdjs.Test_32SceneCode.GDLeftObjects2[0] : null), 300, 0);
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects2[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Test_32SceneCode.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDEnemyObjects1[i].getVariableString(gdjs.Test_32SceneCode.GDEnemyObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDEnemyObjects1[k] = gdjs.Test_32SceneCode.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Right"), gdjs.Test_32SceneCode.GDRightObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects1[i].addForceTowardObject((gdjs.Test_32SceneCode.GDRightObjects1.length !== 0 ? gdjs.Test_32SceneCode.GDRightObjects1[0] : null), 300, 0);
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects1[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList4(runtimeScene);} //End of subevents
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlugObjects1Objects = Hashtable.newFrom({"Slug": gdjs.Test_32SceneCode.GDSlugObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects2});
gdjs.Test_32SceneCode.asyncCallback10896916 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects, 300, 0, "");
}
gdjs.Test_32SceneCode.localVariables.length = 0;
}
gdjs.Test_32SceneCode.idToCallbackMap.set(10896916, gdjs.Test_32SceneCode.asyncCallback10896916);
gdjs.Test_32SceneCode.eventsList6 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
for (const obj of gdjs.Test_32SceneCode.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Test_32SceneCode.asyncCallback10896916(runtimeScene, asyncObjectsList)), 10896916, asyncObjectsList);
}
}

}


};gdjs.Test_32SceneCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slug"), gdjs.Test_32SceneCode.GDSlugObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlugObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDPlayerObjects1[k] = gdjs.Test_32SceneCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDPlayerObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList6(runtimeScene);} //End of subevents
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlugObjects1Objects = Hashtable.newFrom({"Slug": gdjs.Test_32SceneCode.GDSlugObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDdoorObjects1Objects = Hashtable.newFrom({"door": gdjs.Test_32SceneCode.GDdoorObjects1});
gdjs.Test_32SceneCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Left"), gdjs.Test_32SceneCode.GDLeftObjects1);
gdjs.copyArray(runtimeScene.getObjects("Right"), gdjs.Test_32SceneCode.GDRightObjects1);
gdjs.copyArray(runtimeScene.getObjects("sludge_left"), gdjs.Test_32SceneCode.GDsludge_9595leftObjects1);
gdjs.copyArray(runtimeScene.getObjects("sludge_right"), gdjs.Test_32SceneCode.GDsludge_9595rightObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDLeftObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDLeftObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDRightObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDRightObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDsludge_9595leftObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDsludge_9595leftObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDsludge_9595rightObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDsludge_9595rightObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("potion"), gdjs.Test_32SceneCode.GDpotionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDpotionObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.Test_32SceneCode.GDNewText2Objects1);
/* Reuse gdjs.Test_32SceneCode.GDPlayerObjects1 */
/* Reuse gdjs.Test_32SceneCode.GDpotionObjects1 */
gdjs.Test_32SceneCode.GDMagic2Objects1.length = 0;

{for(var i = 0, len = gdjs.Test_32SceneCode.GDpotionObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDpotionObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/pickups/pop.ogg", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDMagic2Objects1Objects, (( gdjs.Test_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDNewText2Objects1[i].getBehavior("Text").setText("Potion: " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()) + "/3");
}
}
}

}


{


gdjs.Test_32SceneCode.eventsList2(runtimeScene);
}


{


gdjs.Test_32SceneCode.eventsList5(runtimeScene);
}


{


gdjs.Test_32SceneCode.eventsList7(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slug"), gdjs.Test_32SceneCode.GDSlugObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDSlugObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDPlayerObjects1[k] = gdjs.Test_32SceneCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDSlugObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDSlugObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDSlugObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10898244);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("door"), gdjs.Test_32SceneCode.GDdoorObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDdoorObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDdoorObjects1[i].getBehavior("Animation").setAnimationName("open");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("door"), gdjs.Test_32SceneCode.GDdoorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDdoorObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDdoorObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDdoorObjects1[i].getBehavior("Animation").getAnimationName() == "open" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDdoorObjects1[k] = gdjs.Test_32SceneCode.GDdoorObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDdoorObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Congrats", false);
}
}

}


};

gdjs.Test_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDpotionObjects1.length = 0;
gdjs.Test_32SceneCode.GDpotionObjects2.length = 0;
gdjs.Test_32SceneCode.GDpotionObjects3.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects1.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects2.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects3.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Test_32SceneCode.GDTilemapObjects1.length = 0;
gdjs.Test_32SceneCode.GDTilemapObjects2.length = 0;
gdjs.Test_32SceneCode.GDTilemapObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Test_32SceneCode.GDSlugObjects1.length = 0;
gdjs.Test_32SceneCode.GDSlugObjects2.length = 0;
gdjs.Test_32SceneCode.GDSlugObjects3.length = 0;
gdjs.Test_32SceneCode.GDLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595leftObjects1.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595leftObjects2.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595leftObjects3.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595rightObjects1.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595rightObjects2.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595rightObjects3.length = 0;
gdjs.Test_32SceneCode.GDMagicObjects1.length = 0;
gdjs.Test_32SceneCode.GDMagicObjects2.length = 0;
gdjs.Test_32SceneCode.GDMagicObjects3.length = 0;
gdjs.Test_32SceneCode.GDMagic2Objects1.length = 0;
gdjs.Test_32SceneCode.GDMagic2Objects2.length = 0;
gdjs.Test_32SceneCode.GDMagic2Objects3.length = 0;
gdjs.Test_32SceneCode.GDStarSparksObjects1.length = 0;
gdjs.Test_32SceneCode.GDStarSparksObjects2.length = 0;
gdjs.Test_32SceneCode.GDStarSparksObjects3.length = 0;
gdjs.Test_32SceneCode.GDdoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDdoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDdoorObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewTextObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewTextObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewTextObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewText2Objects1.length = 0;
gdjs.Test_32SceneCode.GDNewText2Objects2.length = 0;
gdjs.Test_32SceneCode.GDNewText2Objects3.length = 0;

gdjs.Test_32SceneCode.eventsList8(runtimeScene);
gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDpotionObjects1.length = 0;
gdjs.Test_32SceneCode.GDpotionObjects2.length = 0;
gdjs.Test_32SceneCode.GDpotionObjects3.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects1.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects2.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects3.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Test_32SceneCode.GDTilemapObjects1.length = 0;
gdjs.Test_32SceneCode.GDTilemapObjects2.length = 0;
gdjs.Test_32SceneCode.GDTilemapObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Test_32SceneCode.GDSlugObjects1.length = 0;
gdjs.Test_32SceneCode.GDSlugObjects2.length = 0;
gdjs.Test_32SceneCode.GDSlugObjects3.length = 0;
gdjs.Test_32SceneCode.GDLeftObjects1.length = 0;
gdjs.Test_32SceneCode.GDLeftObjects2.length = 0;
gdjs.Test_32SceneCode.GDLeftObjects3.length = 0;
gdjs.Test_32SceneCode.GDRightObjects1.length = 0;
gdjs.Test_32SceneCode.GDRightObjects2.length = 0;
gdjs.Test_32SceneCode.GDRightObjects3.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595leftObjects1.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595leftObjects2.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595leftObjects3.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595rightObjects1.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595rightObjects2.length = 0;
gdjs.Test_32SceneCode.GDsludge_9595rightObjects3.length = 0;
gdjs.Test_32SceneCode.GDMagicObjects1.length = 0;
gdjs.Test_32SceneCode.GDMagicObjects2.length = 0;
gdjs.Test_32SceneCode.GDMagicObjects3.length = 0;
gdjs.Test_32SceneCode.GDMagic2Objects1.length = 0;
gdjs.Test_32SceneCode.GDMagic2Objects2.length = 0;
gdjs.Test_32SceneCode.GDMagic2Objects3.length = 0;
gdjs.Test_32SceneCode.GDStarSparksObjects1.length = 0;
gdjs.Test_32SceneCode.GDStarSparksObjects2.length = 0;
gdjs.Test_32SceneCode.GDStarSparksObjects3.length = 0;
gdjs.Test_32SceneCode.GDdoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDdoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDdoorObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewTextObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewTextObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewTextObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewText2Objects1.length = 0;
gdjs.Test_32SceneCode.GDNewText2Objects2.length = 0;
gdjs.Test_32SceneCode.GDNewText2Objects3.length = 0;


return;

}

gdjs['Test_32SceneCode'] = gdjs.Test_32SceneCode;
