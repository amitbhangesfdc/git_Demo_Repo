import { LightningElement, api } from 'lwc';
import { updateRecord } from "lightning/uiRecordApi"
import ID_FIELD from "@salesforce/schema/Case.Id";
import STATUS_FEILD from "@salesforce/schema/Case.Status";
import IS_ESCALATED from "@salesforce/schema/Case.IsEscalated";
import ToastContainer from 'lightning/toastContainer';
import Toast from 'lightning/toast';
import CommentsModal from 'c/scCommentsModal'
export default class ScDisplayCases extends LightningElement {
    @api cases;

    connectedCallback() {
        const toastContainer = ToastContainer.instance();
        toastContainer.maxToasts = 5;
        toastContainer.toastPosition = 'top-center';
    }

    async handleClick(event) {
        let action = event.target.name;
        const caseRec = event.target.value;

        if (action == 'escalate') {
            this.handleEscalate(caseRec)
        } else if (action == 'reopen') {
            this.handleReopen(caseRec)
        } else if (action == 'comments') {
            //comments modal
            const commentsModalResult = await CommentsModal.open({
                size: 'medium',
                content : caseRec
            })

            if(commentsModalResult == 'okay'){
                Toast.show({
                    label: 'Success',
                    message: 'Case Comment Posted Successfully!!',
                    variant: 'success',
                    mode: 'dismissible'
                }, this);
                this.raiseEvent(false, true);
            }

        }
    }

    handleReopen(caseRec) {
        const fields = {};
        fields[ID_FIELD.fieldApiName] = caseRec.Id;
        fields[STATUS_FEILD.fieldApiName] = 'New';
        this.updateCaseStatus(fields);
    }

    handleEscalate(caseRec) {
        const fields = {};
        fields[ID_FIELD.fieldApiName] = caseRec.Id;
        fields[STATUS_FEILD.fieldApiName] = 'Escalated';
        fields[IS_ESCALATED.fieldApiName] = true;
        this.updateCaseStatus(fields);
    }

    updateCaseStatus(fields) {
        this.raiseEvent(true, false);
        const recordInput = {
            fields: fields
        };
        updateRecord(recordInput).then(() => {
            Toast.show({
                label: 'Case Updated',
                message: 'Case Updated Successfully!',
                variant: 'success',
                mode: 'dismissible'
            }, this);
            this.raiseEvent(false, true);
        }).catch(error => {
            Toast.show({
                label: 'Error',
                message: 'Error Occurred',
                variant: 'error',
                mode: 'dismissible'
            }, this);
            this.raiseEvent(false, false);
        });
    }

    raiseEvent(spinner, refreshCases) {
        const detail = {
            spinner: spinner,
            refreshCases: refreshCases
        };
        const customEvent = new CustomEvent('sccaseevent', { detail });
        this.dispatchEvent(customEvent);
    }

}