import { LightningElement } from 'lwc';
import isGuest from "@salesforce/user/isGuest";
import basePath from "@salesforce/community/basePath";
export default class ScLogOut extends LightningElement {

    get isGuest(){
        return isGuest;
    }

    handleLogOut(){
        const sitePrefix = basePath.replace('/', '');
        window.location.href = `/${sitePrefix}vforcesite/secur/logout.jsp`;
    }
}