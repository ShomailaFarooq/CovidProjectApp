package com.demo.service;

import java.util.ArrayList;
import java.util.List;

import com.demo.beans.Covaxin;
import com.demo.beans.Covisheild;
import com.google.gson.Gson;

public class TestJava {
	public String getList(int id) {
		Gson gson=new Gson();
		String jsonprodlist=null;
		
		if(id==1) {
		List<Covaxin> ls = new ArrayList<>();
		Covaxin co1 = new Covaxin("Covaxin-1","28 days","fever,headache","Paracetamol for fever,consult doctor");	
		Covaxin co2 = new Covaxin("Covaxin-2","30 days","fever,headache","Paracetamol for fever,consult doctor");
		ls.add(co1);
		ls.add(co2);
		jsonprodlist=gson.toJson(ls);
		}
		else if(id==2) {
		List<Covisheild> ls = new ArrayList<>();
		Covisheild cv1 = new Covisheild("Covishield-1","56 days","fever,headache,bodyache","Paracetamol for fever,consult doctor");
		Covisheild cv2 = new Covisheild("Covishield-2","28 days","fever,headache","Paracetamol for fever,consult doctor");
		ls.add(cv1);
		ls.add(cv2);
		jsonprodlist=gson.toJson(ls);
		}
		
		System.out.println(jsonprodlist);
		return jsonprodlist;
	}
	
}
