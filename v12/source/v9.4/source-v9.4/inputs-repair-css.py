"""Preserve the field styling owned by controls with an existing outer frame."""


def repair_forms_css(text):
    combined_field = (
        "html[data-v93-forms] [data-v93-form] "
        ":is(input:not([type=checkbox]):not([type=radio]):not([type=file]):"
        "not([type=range]):not([type=hidden]),textarea,select,[role=textbox])"
    )
    # Each existing component already draws its own complete field. Keep
    # :where() here so the exclusion cannot change other selectors' specificity.
    exceptions = ":not(:where(.pr-search > input, .v7-time-input > input, .v93-card-faces textarea))"
    original = combined_field + " {"
    if text.count(original) != 1:
        raise ValueError("Expected exactly one V9.3 general native-field rule")
    return text.replace(original, combined_field + exceptions + " {", 1)
