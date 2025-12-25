package com.demo.servlets;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.demo.service.TestJava;
@WebServlet("/getpreference")
public class ControllerServlet extends HttpServlet {
	public void doGet(HttpServletRequest request,HttpServletResponse response) throws IOException {
		PrintWriter out = response.getWriter();
		TestJava tj = new TestJava();
		int id = Integer.parseInt(request.getParameter("id"));
		String jsonlist=tj.getList(id);
		out.println(jsonlist);
	}

}
