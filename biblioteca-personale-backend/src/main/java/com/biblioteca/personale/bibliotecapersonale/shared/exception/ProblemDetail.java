package com.biblioteca.personale.bibliotecapersonale.shared.exception;

import org.springframework.http.HttpStatus;

import java.util.Map;

public class ProblemDetail {
    private String type;
    private String title;
    private int status;
    private String detail;
    private String instance;
    private String traceId;
    private Map<String, String> errors;

    public static ProblemDetail forStatusAndDetail(HttpStatus status, String detail) {
        ProblemDetail pd = new ProblemDetail();
        pd.type = "about:blank";
        pd.title = status.getReasonPhrase();
        pd.status = status.value();
        pd.detail = detail;
        return pd;
    }

    public String getType() {
        return type;
    }

    public String getTitle() {
        return title;
    }

    public int getStatus() {
        return status;
    }

    public String getDetail() {
        return detail;
    }

    public String getInstance() {
        return instance;
    }

    public void setInstance(String instance) {
        this.instance = instance;
    }

    public String getTraceId() {
        return traceId;
    }

    public void setTraceId(String traceId) {
        this.traceId = traceId;
    }

    public Map<String, String> getErrors() {
        return errors;
    }

    public void setErrors(Map<String, String> errors) {
        this.errors = errors;
    }

    public void setDetail(String detail) {
        this.detail = detail;
    }
}
