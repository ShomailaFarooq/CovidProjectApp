package com.demo.beans;

public class Covaxin {
	private String name;
	private String seconddose;
	private String sideeffects;
	private String precautions;
	
	public Covaxin() {
		super();
		// TODO Auto-generated constructor stub
	}
	public Covaxin(String name, String seconddose, String sideeffects, String precautions) {
		super();
		this.name = name;
		this.seconddose = seconddose;
		this.sideeffects = sideeffects;
		this.precautions = precautions;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getSeconddose() {
		return seconddose;
	}
	public void setSeconddose(String seconddose) {
		this.seconddose = seconddose;
	}
	public String getSideeffects() {
		return sideeffects;
	}
	public void setSideeffects(String sideeffects) {
		this.sideeffects = sideeffects;
	}
	public String getPrecautions() {
		return precautions;
	}
	public void setPrecautions(String precautions) {
		this.precautions = precautions;
	}
	@Override
	public String toString() {
		return "Covaxin [name=" + name + ", seconddose=" + seconddose + ", sideeffects=" + sideeffects
				+ ", precautions=" + precautions + "]";
	}
}
