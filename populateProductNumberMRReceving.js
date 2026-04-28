function populateProductNumberMRReceving(executionContext) {
    var formContext = executionContext.getFormContext();
 
    var lookupFieldName = "ctkyelo_product"; 
    var targetFieldName = "ctk_productnumber";
    var sourceFieldName = "msdyn_productnumber";
 
    var targetAttr = formContext.getAttribute(targetFieldName);
 
 
    if (targetAttr != null && targetAttr.getValue() != null && targetAttr.getValue() !== "") {
        return; 
    }
 
 
    var productLookup = formContext.getAttribute(lookupFieldName);
    if (productLookup != null && productLookup.getValue() != null) {
        var productId = productLookup.getValue()[0].id.replace('{', '').replace('}', '');
 
        Xrm.WebApi.retrieveRecord("product", productId, "?$select=" + sourceFieldName).then(
            function success(result) {
                if (result[sourceFieldName] != null) {
                    // Set the value and ensure it's included in the save payload
                    targetAttr.setValue(result[sourceFieldName]);
                    targetAttr.setSubmitMode("always");
 
                    // 3. Save the form automatically
                    formContext.data.entity.save();
                }
            },
            function (error) {
                console.error("Error retrieving product number: " + error.message);
            }
        );
    }
}