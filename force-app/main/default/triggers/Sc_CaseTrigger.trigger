trigger Sc_CaseTrigger on Case (before insert) {
    if(Trigger.isBefore && Trigger.isInsert){
        SC_CaseTriggerHandler.beforeInsert(Trigger.new);
    }
}